// State-wise maternal / mental-health helpline numbers for India.
// "default" is used when the user's state is unknown.
// Each entry: { phone, whatsapp (optional), email }

const HELPLINES = {
  default: {
    phone: "+911800599-0019", // iCall national helpline
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Andhra Pradesh
  AP: {
    phone: "+918004252523",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Telangana
  TS: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Karnataka
  KA: {
    phone: "+918046110007", // NIMHANS
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Tamil Nadu
  TN: {
    phone: "+914425340785",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Kerala
  KL: {
    phone: "+914842540530", // DISHA helpline
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Maharashtra
  MH: {
    phone: "+919152987821", // iCall Mumbai
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Delhi
  DL: {
    phone: "+911141092787", // Vandrevala Foundation
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Uttar Pradesh
  UP: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Gujarat
  GJ: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Rajasthan
  RJ: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // West Bengal
  WB: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Madhya Pradesh
  MP: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Bihar
  BR: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Punjab
  PB: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Odisha
  OD: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Assam
  AS: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Jharkhand
  JH: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Chhattisgarh
  CG: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },

  // Goa
  GA: {
    phone: "+911800599-0019",
    whatsapp: "+919152987821",
    email: "support@prasuta.org",
  },
};

// Labels for the state picker – code → display name
export const STATE_LABELS = {
  AP: "Andhra Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CG: "Chhattisgarh",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  MH: "Maharashtra",
  MP: "Madhya Pradesh",
  OD: "Odisha",
  PB: "Punjab",
  RJ: "Rajasthan",
  TN: "Tamil Nadu",
  TS: "Telangana",
  UP: "Uttar Pradesh",
  WB: "West Bengal",
};

export default HELPLINES;
