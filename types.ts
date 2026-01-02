
export interface ScannedQR {
  id: string;
  text: string;
  timestamp: number;
}

export interface HistoryItem extends ScannedQR {}
