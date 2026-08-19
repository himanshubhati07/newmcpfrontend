export type Role = 'admin' | 'user';
export interface Member { id: string; name: string; username: string; status: 'In gym' | 'Checked out'; checkIn: string; checkOut?: string; membership: string; avatar: string; }
export interface Exercise { id: string; name: string; category: string; equipment: string; duration: string; imageUrl: string; instructions: string[]; tip: string; }
export interface User { id: string; name: string; email: string; password: string; role: Role; }
