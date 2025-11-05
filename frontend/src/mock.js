// Mock data para la aplicación de radar de habilidades

export const mockSkills = [
  { id: '1', name: 'Comunicación' },
  { id: '2', name: 'Estrategia' },
  { id: '3', name: 'Conocimiento' },
  { id: '4', name: 'Empatía' },
  { id: '5', name: 'Adaptabilidad' },
  { id: '6', name: 'Actitud' }
];

export const mockSalespersons = [
  {
    id: '1',
    name: 'Ana García',
    email: 'ana.garcia@empresa.com',
    position: 'Vendedor Senior',
    ratings: {
      '1': 9,
      '2': 8,
      '3': 9,
      '4': 10,
      '5': 8,
      '6': 9
    }
  },
  {
    id: '2',
    name: 'Carlos Rodríguez',
    email: 'carlos.rodriguez@empresa.com',
    position: 'Vendedor Junior',
    ratings: {
      '1': 7,
      '2': 6,
      '3': 7,
      '4': 8,
      '5': 7,
      '6': 8
    }
  },
  {
    id: '3',
    name: 'María López',
    email: 'maria.lopez@empresa.com',
    position: 'Gerente de Ventas',
    ratings: {
      '1': 10,
      '2': 9,
      '3': 8,
      '4': 9,
      '5': 9,
      '6': 10
    }
  },
  {
    id: '4',
    name: 'Juan Martínez',
    email: 'juan.martinez@empresa.com',
    position: 'Vendedor',
    ratings: {
      '1': 8,
      '2': 7,
      '3': 8,
      '4': 7,
      '5': 8,
      '6': 7
    }
  }
];

// Usuario mock para login
export const mockUser = {
  username: 'admin',
  password: 'admin'
};
