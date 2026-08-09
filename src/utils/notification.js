// Phone & Browser Notification Helper for Order Submissions

export const playOrderNotificationSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    const playNote = (freq, startTime, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.3, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    const now = ctx.currentTime;
    playNote(523.25, now, 0.15); // C5
    playNote(659.25, now + 0.12, 0.15); // E5
    playNote(783.99, now + 0.24, 0.4);  // G5
  } catch (e) {
    console.warn('Audio chime warning:', e);
  }
};

export const sendSystemNotification = (title, body) => {
  try {
    if (!('Notification' in window)) return;

    if (Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/favicon.ico'
      });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then((permission) => {
        if (permission === 'granted') {
          new Notification(title, {
            body,
            icon: '/favicon.ico'
          });
        }
      });
    }
  } catch (err) {
    console.warn('System notification note:', err);
  }
};

export const sendWhatsAppNotification = (order, targetPhoneNumber = '916369647192') => {
  if (!order) return;
  const cleanPhone = targetPhoneNumber.replace(/[^\d]/g, '');

  const text = `🚀 *NEW ORDER PLACED!*%0A%0A` +
    `*Order ID:* ${order.id}%0A` +
    `*Client:* ${order.clientName}%0A` +
    `*Email:* ${order.clientEmail}%0A` +
    `*Phone:* ${order.clientPhone || 'Not provided'}%0A` +
    `*Project:* ${order.projectType}%0A` +
    `*Estimated Price:* $${order.estimatedPrice}%0A` +
    `*Budget:* ${order.budgetRange}%0A` +
    `*Deadline:* ${order.deadline}%0A` +
    `*Scope:* ${order.projectScope}`;

  const waUrl = `https://wa.me/${cleanPhone}?text=${text}`;
  window.open(waUrl, '_blank');
};
