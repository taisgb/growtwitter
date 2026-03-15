export interface User {
  id: string;
  username: string;
  name: string;
  imageUrl?: string;
  bio?: string;      
  token?: string;
}

export interface Tweet {
  id: string;
  content: string;
  authorId: string;
  user?: User;   
  author?: User;  
  likes: Like[];
  replies: Tweet[];
  createdAt?: string;
}

export interface Like {
  userId: string;
}

// Estado global de Autenticação
export interface AuthState {
  user: User | null;
  token: string | null;
  isLogged: boolean;
}
