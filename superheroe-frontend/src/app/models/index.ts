export interface Superheroe {
  id: number;
  nombre: string;
  poder: string;
  fortaleza: string;
  resistencia: string;
  debilidad: string;
  imagen_url: string;
  esFavorito?: boolean;
}

export interface Favorito {
  id: number;
  usuario_id: number;
  superheroe_id: number;
  created_at: string;
}

export interface AuthResponse {
  token: string;
  usuario: {
    id: number;
    email: string;
    nombre: string;
  };
}
