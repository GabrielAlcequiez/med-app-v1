export interface Medicamento {
  id: string;
  nombre: string;
  hora: string; // Formato "HH:mm"
  registros: Record<string, string[]>; // Key: fecha "YYYY-MM-DD", Value: array de horas "HH:mm"
}
