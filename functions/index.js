const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

exports.setIITDHClaim = functions.auth.user().onCreate(async (user) => {
  const email = (user.email || "").toLowerCase();
  if (email.endsWith("@iitdh.ac.in")) {
    try {
      await admin.auth().setCustomUserClaims(user.uid, { iitdh: true });
      console.log("✅ Set iitdh claim for", user.email);
    } catch (err) {
      console.error("❌ Error setting custom claim:", err);
    }
  } else {
    console.log("No claim set for", user.email);
  }
  return null;
});
