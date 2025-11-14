export interface User {
  id: number;
  name: string;
}

export interface Channel {
  id: number;
  name: string;
}

export interface Message {
  id: number;
  channelId: number;
  userId: number;
  text: string;
  timestamp: string;
  user?: User;
}

export interface ApiResponse {
  users: User[];
  channels: Channel[];
  messages: Message[];
}