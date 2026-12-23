// مساعد · طبقة التسجيل (client)
// بتشتغل مع جدول registration_requests ودوال السيرفر. مفيش signUp هنا خالص.
// الاستخدام من داخل app.js:
//   await MPREG.submit({...})            // إرسال طلب جديد
//   await MPREG.state()                  // pending / rejected / none
//   await MPREG.approve(id)              // مدير النظام
//   await MPREG.reject(id, reason)       // مدير النظام
//   await MPREG.resendApprovalEmail(id)  // إعادة إرسال

(function () {
  "use strict";

  // المفتاح العام (SPKI base64) اللي بيتولد من keygen.html — آمن إنه يبقى في الكود.
  var REG_PW_PUBLIC_KEY = "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwiouq1UibMD1wyjxJYdRPcdwP0QCKbjyLDXZpaShXRf7xqH2lHTfV5DTcexeuru5svosyGdXZF7J4YCq6SeFmoc/3ixqJlr4ZYkg0ZnY0J2AFGPYD74RIenbNAj/xCZSsnpU9u8KQldRlutscKkU+uU9n+ldMIrt8HuKAcKjraYUOrcvtRN1Do3BOwLViLkW35W6qrWB4GgGiOThw5yTbwseSwbEg7LlbOL5AWzqwwfjqsPm5GBNnsllgsGBARXpl8kD6GDkOqZZ+qH7s3Xfg2U3hSbOL2w/4An6GGntzJQRHPWM5rd+VtGDcMnHU+w7e9V14JSV/ajP4hHeC21lDQIDAQAB";

  function client() {
    return window.sb || (window.supabaseClient || null);
  }

  function b64ToBytes(b64) {
    var bin = atob(String(b64).replace(/\s+/g, ""));
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function bytesToB64(buf) {
    var bytes = new Uint8Array(buf);
    var s = "";
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }

  async function encryptPassword(password) {
    if (!REG_PW_PUBLIC_KEY || REG_PW_PUBLIC_KEY.indexOf("PUT_PUBLIC_KEY") === 0) {
      throw new Error("registration key not configured");
    }
    var key = await crypto.subtle.importKey(
      "spki",
      b64ToBytes(REG_PW_PUBLIC_KEY),
      { name: "RSA-OAEP", hash: "SHA-256" },
      false,
      ["encrypt"]
    );
    var ct = await crypto.subtle.encrypt(
      { name: "RSA-OAEP" },
      key,
      new TextEncoder().encode(password)
    );
    return bytesToB64(ct);
  }

  // بيانات الطلب بنفس أسماء الأعمدة
  async function submit(data) {
    var sb = client();
    if (!sb) throw new Error("no supabase client");
    var row = {
      owner_name: String(data.owner_name || "").trim(),
      owner_birthdate: data.owner_birthdate || null,
      owner_phone: String(data.owner_phone || "").trim(),
      owner_email: String(data.owner_email || "").trim().toLowerCase(),
      facility_phone: String(data.facility_phone || "").trim(),
      facility_activity: String(data.facility_activity || "").trim(),
      facility_activity_other:
        data.facility_activity === "أخرى" ? String(data.facility_activity_other || "").trim() : null,
      facility_name: String(data.facility_name || "").trim(),
      country: data.country || "مصر",
      governorate: String(data.governorate || "").trim(),
      facility_address: String(data.facility_address || "").trim(),
      password_enc: await encryptPassword(data.password),
    };
    var res = await sb.from("registration_requests").insert(row);
    if (res.error) throw res.error;
    return true;
  }

  async function state() {
    var sb = client();
    if (!sb) throw new Error("no supabase client");
    var res = await sb.rpc("my_registration_state");
    if (res.error) throw res.error;
    var row = Array.isArray(res.data) ? res.data[0] : res.data;
    return row || { state: "none", reason: null };
  }

  async function approve(requestId) {
    var sb = client();
    if (!sb) throw new Error("no supabase client");
    var res = await sb.functions.invoke("approve-registration", {
      body: { request_id: requestId },
    });
    if (res.error) throw res.error;
    if (res.data && res.data.error) throw new Error(res.data.error);
    return res.data;
  }

  async function reject(requestId, reason) {
    var sb = client();
    if (!sb) throw new Error("no supabase client");
    var res = await sb.rpc("reject_registration_request", {
      p_request_id: requestId,
      p_reason: String(reason || "").trim(),
    });
    if (res.error) throw res.error;
    return true;
  }

  async function resendApprovalEmail(requestId) {
    var sb = client();
    if (!sb) throw new Error("no supabase client");
    var res = await sb.functions.invoke("notify-approved", {
      body: { request_id: requestId },
    });
    if (res.error) throw res.error;
    return res.data;
  }

  window.MPREG = {
    submit: submit,
    state: state,
    approve: approve,
    reject: reject,
    resendApprovalEmail: resendApprovalEmail,
  };
})();
