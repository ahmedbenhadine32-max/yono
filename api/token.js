const { RtcTokenBuilder, RtcRole } = require('agora-token');

module.exports = (req, res) => {
  const appID = process.env.APP_ID;
  const appCertificate = process.env.APP_CERTIFICATE;
  const channelName = req.query.channelName;
  const uid = parseInt(req.query.uid || '0');
  const role = req.query.role === 'subscriber' ? RtcRole.SUBSCRIBER : RtcRole.PUBLISHER;

  if (!channelName) {
    return res.status(400).json({ error: 'channelName is required' });
  }

  const expirationTimeInSeconds = 3600;
  const currentTimestamp = Math.floor(Date.now() / 1000);
  const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;

  const token = RtcTokenBuilder.buildTokenWithUid(
    appID, appCertificate, channelName, uid, role, privilegeExpiredTs, privilegeExpiredTs
  );

  return res.status(200).json({ rtcToken: token });
};
