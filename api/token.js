const { RtcTokenBuilder, RtcRole } = require('agora-token');

module.exports = (req, res) => {
  const appID = process.env.APP_ID || process.env.AGORA_APP_ID;
  const appCertificate =
    process.env.APP_CERTIFICATE || process.env.AGORA_APP_CERTIFICATE;

  // نقبل المعلومات من الرابط ومن جسم الطلب بجوج
  const data = { ...req.query, ...(req.body || {}) };
  const channelName = data.channelName;
  const uid = parseInt(data.uid || '0', 10);
  const role =
    data.role === 'subscriber' ? RtcRole.SUBSCRIBER : RtcRole.PUBLISHER;

  if (!channelName) {
    return res.status(400).json({ error: 'channelName is required' });
  }
  if (!appID || !appCertificate) {
    return res.status(500).json({ error: 'APP_ID or APP_CERTIFICATE missing' });
  }

  const expirationTimeInSeconds = 3600;
  const currentTimestamp = Math.floor(Date.now() / 1000);
  const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;

  const token = RtcTokenBuilder.buildTokenWithUid(
    appID,
    appCertificate,
    channelName,
    uid,
    role,
    privilegeExpiredTs,
    privilegeExpiredTs
  );

  // نرجع التوكن بالسميتين بجوج باش يلقاه التطبيق
  return res.status(200).json({ token, rtcToken: token });
};
