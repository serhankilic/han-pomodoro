export interface Activity {
  id: string;
  title: string;
  type: 'completed' | 'interrupted'; // İşin durumu
  duration: number; // Dakika cinsinden süre
  startTime: string; // "10:30 AM" gibi formatlanmış zaman
}
