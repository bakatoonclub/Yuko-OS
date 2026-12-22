    function rwMediaPolicy() {
      const dev = window.rwDev || {};
      let tier = ['low','mid','high'].includes(dev.tier) ? dev.tier : 'mid';
      const ua = navigator.userAgent || '';
      const inApp = /FBAN|FBAV|FB_IAB|Line\/|Instagram|MicroMessenger|Messenger|BytedanceWebview|musical_ly|TikTok|; wv\)|WebView/i.test(ua);
      const conn = navigator.connection || {};
      const perf = window.rwPerf && window.rwPerf.report ? window.rwPerf.report() : (window.rwPerf || {});
      if (tier === 'high' && inApp) tier = 'mid';
      if (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '') || (perf.samples >= 3 && perf.lite)) tier = 'low';
      const profiles = {
        low: { width:480, bitrate:700000, liveBitrate:500000, fps:24, totalLiveBitrate:1000000 },
        mid: { width:720, bitrate:1500000, liveBitrate:1100000, fps:30, totalLiveBitrate:3300000 },
        high: { width:1080, bitrate:3000000, liveBitrate:2000000, fps:30, totalLiveBitrate:6000000 }
      };
      const profile = Object.assign({tier,inApp},profiles[tier]);
      profile.transform = `vc_h264,ac_aac,q_auto:good,br_${Math.round(profile.bitrate/1000)}k,w_${profile.width},h_${profile.width},c_limit,f_mp4`;
      return profile;
    }
    function rwVideoDeliveryUrl(src) {
      const match = /^(https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/)([^/]+)\/(.+?)\.mp4$/.exec(String(src || ''));
      if (!match || !/^[a-z]+_/.test(match[2])) return src;
      let preference = ''; try { preference = localStorage.getItem('yuko_vq') || ''; } catch (e) {}
      return preference && preference !== 'auto' ? src : match[1]+rwMediaPolicy().transform+'/'+match[3]+'.mp4';
    }
