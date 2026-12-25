import cron from 'node-cron';
import Reminder from '../models/Reminder.js';

export const startReminderScheduler = (io) => {
  cron.schedule('* * * * *', async () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const timeStr = `${hh}:${mm}`;
    const todayKey = now.toISOString().slice(0, 10);
    const day = now.getDay();

    const due = await Reminder.find({
      enabled: true,
      timeHHMM: timeStr,
      daysOfWeek: day,
      lastTriggeredDate: { $ne: todayKey },
    });

    for (const r of due) {
      r.lastTriggeredDate = todayKey;
      await r.save();
      io.to(`user:${r.userId}`).emit('reminder:due', {
        id: r._id,
        type: r.type,
        title: r.title,
        timeHHMM: r.timeHHMM,
      });
    }
  });
};