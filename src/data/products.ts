import { Product } from '../types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Silla Ejecutiva Premium',
    code: 'SE-001',
    category: 'sillas',
    images: [
      'https://images.pexels.com/photos/586730/pexels-photo-586730.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 120,
      width: 65,
      depth: 65,
      unit: 'cm'
    },
    materials: ['Cuero genuino', 'Acero inoxidable', 'Espuma de alta densidad'],
    weight: 18.5,
    loadCapacity: 150,
    availableColors: ['Negro', 'Marrón', 'Blanco'],
    price: 450,
    availability: 'in-stock',
    stock: 25,
    careInstructions: [
      'Limpiar con paño húmedo semanalmente',
      'Usar productos específicos para cuero',
      'Evitar exposición directa al sol',
      'Lubricar mecanismos cada 6 meses'
    ],
    description: 'Silla ejecutiva de lujo con respaldo alto y sistema de reclinación ajustable. Perfecta para oficinas ejecutivas.',
    features: ['Reclinación ajustable', 'Reposabrazos acolchados', 'Ruedas silenciosas', 'Soporte lumbar']
  },
  {
    id: '2',
    name: 'Mesa de Conferencias Moderna',
    code: 'MC-002',
    category: 'mesas',
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 75,
      width: 240,
      depth: 120,
      unit: 'cm'
    },
    materials: ['Madera de roble', 'Acero cromado', 'Vidrio templado'],
    weight: 85,
    loadCapacity: 200,
    availableColors: ['Roble natural', 'Nogal', 'Blanco mate'],
    price: 1200,
    availability: 'in-stock',
    stock: 8,
    careInstructions: [
      'Limpiar superficie con productos para madera',
      'Usar posavasos y manteles protectores',
      'Evitar objetos punzantes',
      'Pulir cada 3 meses'
    ],
    description: 'Mesa de conferencias elegante para 8-10 personas con acabado en madera noble y estructura metálica.',
    features: ['Gestión de cables integrada', 'Superficie anti-rayones', 'Montaje modular', 'Garantía 5 años']
  },
  {
    id: '3',
    name: 'Escritorio L-Shape Pro',
    code: 'ES-003',
    category: 'escritorios',
    images: [
      'https://images.pexels.com/photos/6801642/pexels-photo-6801642.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7005498/pexels-photo-7005498.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4050411/pexels-photo-4050411.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 75,
      width: 160,
      depth: 120,
      unit: 'cm'
    },
    materials: ['MDF laminado', 'Acero powder coating', 'Melamina resistente'],
    weight: 42,
    loadCapacity: 80,
    availableColors: ['Blanco', 'Negro', 'Roble claro', 'Grafito'],
    price: 320,
    availability: 'low-stock',
    stock: 3,
    careInstructions: [
      'Limpiar con paño húmedo',
      'No usar productos abrasivos',
      'Verificar tornillería mensualmente',
      'Proteger de la humedad'
    ],
    description: 'Escritorio en forma de L ideal para oficinas modernas con amplio espacio de trabajo y almacenamiento.',
    features: ['Cajones con rieles telescópicos', 'Gestión de cables', 'Superficie anti-bacteriana', 'Patas ajustables']
  },
  {
    id: '4',
    name: 'Estantería Industrial Vintage',
    code: 'EV-004',
    category: 'estanterias',
    images: [
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 180,
      width: 80,
      depth: 35,
      unit: 'cm'
    },
    materials: ['Madera de pino reciclada', 'Hierro forjado', 'Acabado vintage'],
    weight: 28,
    loadCapacity: 120,
    availableColors: ['Madera natural', 'Nogal envejecido', 'Blanco decapado'],
    price: 180,
    availability: 'in-stock',
    stock: 15,
    careInstructions: [
      'Limpiar con paño seco',
      'Aplicar cera para madera cada 6 meses',
      'Evitar sobrecarga de peso',
      'Fijar a la pared si es necesario'
    ],
    description: 'Estantería de estilo industrial con 5 niveles, perfecta para oficinas con decoración vintage o moderna.',
    features: ['5 niveles ajustables', 'Estructura reforzada', 'Diseño versátil', 'Fácil montaje']
  },
  {
    id: '5',
    name: 'Sofá de Oficina Modular',
    code: 'SO-005',
    category: 'sofas',
    images: [
      'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6585598/pexels-photo-6585598.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 85,
      width: 200,
      depth: 90,
      unit: 'cm'
    },
    materials: ['Tela antimanchas', 'Espuma HR', 'Estructura de pino', 'Patas de acero'],
    weight: 55,
    loadCapacity: 300,
    availableColors: ['Gris antracita', 'Azul marino', 'Beige', 'Verde oliva'],
    price: 680,
    availability: 'out-of-stock',
    stock: 0,
    careInstructions: [
      'Aspirar semanalmente',
      'Limpiar manchas inmediatamente',
      'Girar cojines regularmente',
      'Limpieza profesional anual'
    ],
    description: 'Sofá modular de 3 plazas para áreas de descanso en oficina con tapizado resistente y cómodo.',
    features: ['Módulos reconfigurables', 'Tapizado antimanchas', 'Cojines desenfundables', 'Garantía 3 años']
  },
  {
    id: '6',
    name: 'Archivador Metálico Seguro',
    code: 'AM-006',
    category: 'archivadores',
    images: [
      'https://images.pexels.com/photos/7005647/pexels-photo-7005647.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6176726/pexels-photo-6176726.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/5466271/pexels-photo-5466271.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 132,
      width: 42,
      depth: 62,
      unit: 'cm'
    },
    materials: ['Acero laminado en frío', 'Pintura electroestática', 'Rieles telescópicos'],
    weight: 38,
    loadCapacity: 100,
    availableColors: ['Gris metalizado', 'Negro mate', 'Blanco', 'Beige'],
    price: 220,
    availability: 'in-stock',
    stock: 12,
    careInstructions: [
      'Limpiar con paño húmedo',
      'Lubricar rieles cada 6 meses',
      'No sobrecargar cajones',
      'Verificar cerradura periódicamente'
    ],
    description: 'Archivador de 4 cajones con cerradura de seguridad, ideal para documentos confidenciales.',
    features: ['Cerradura central', 'Rieles de carga total', 'Sistema anti-vuelco', 'Etiquetado frontal']
  },
  {
    id: '7',
    name: 'Silla Ergonómica Gaming Pro',
    code: 'SG-007',
    category: 'sillas',
    images: [
      'https://images.pexels.com/photos/4050302/pexels-photo-4050302.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4050299/pexels-photo-4050299.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4050300/pexels-photo-4050300.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 135,
      width: 70,
      depth: 70,
      unit: 'cm'
    },
    materials: ['Cuero sintético', 'Espuma memory foam', 'Acero reforzado'],
    weight: 22,
    loadCapacity: 140,
    availableColors: ['Negro/Rojo', 'Negro/Azul', 'Negro/Verde', 'Todo Negro'],
    price: 380,
    availability: 'in-stock',
    stock: 18,
    careInstructions: [
      'Limpiar con paño húmedo y jabón neutro',
      'Evitar productos químicos agresivos',
      'Lubricar mecanismos cada 4 meses',
      'Verificar tornillería regularmente'
    ],
    description: 'Silla gaming ergonómica con soporte lumbar ajustable y reposabrazos 4D para largas sesiones de trabajo.',
    features: ['Reposabrazos 4D', 'Reclinación 180°', 'Cojín lumbar', 'Ruedas PU silenciosas']
  },
  {
    id: '8',
    name: 'Mesa de Centro Cristal Templado',
    code: 'MC-008',
    category: 'mesas',
    images: [
      'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 45,
      width: 120,
      depth: 60,
      unit: 'cm'
    },
    materials: ['Cristal templado 12mm', 'Acero inoxidable', 'Base cromada'],
    weight: 35,
    loadCapacity: 50,
    availableColors: ['Transparente', 'Ahumado', 'Bronce'],
    price: 280,
    availability: 'in-stock',
    stock: 10,
    careInstructions: [
      'Limpiar con limpiacristales sin amoníaco',
      'Usar paños de microfibra',
      'Evitar golpes y objetos punzantes',
      'Secar inmediatamente después de limpiar'
    ],
    description: 'Mesa de centro moderna con cristal templado de seguridad y base de acero inoxidable.',
    features: ['Cristal de seguridad', 'Base antideslizante', 'Diseño minimalista', 'Fácil limpieza']
  },
  {
    id: '9',
    name: 'Escritorio Standing Desk Eléctrico',
    code: 'ES-009',
    category: 'escritorios',
    images: [
      'https://images.pexels.com/photos/7005498/pexels-photo-7005498.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6801642/pexels-photo-6801642.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4050411/pexels-photo-4050411.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 73,
      width: 140,
      depth: 70,
      unit: 'cm'
    },
    materials: ['Bambú laminado', 'Acero powder coating', 'Motor eléctrico'],
    weight: 48,
    loadCapacity: 100,
    availableColors: ['Bambú natural', 'Nogal', 'Blanco mate'],
    price: 650,
    availability: 'low-stock',
    stock: 4,
    careInstructions: [
      'Limpiar superficie con productos para madera',
      'No sobrecargar durante el movimiento',
      'Verificar conexiones eléctricas mensualmente',
      'Calibrar altura cada 6 meses'
    ],
    description: 'Escritorio de altura ajustable eléctricamente, ideal para alternar entre trabajo sentado y de pie.',
    features: ['Ajuste eléctrico 73-123cm', 'Memoria de posiciones', 'Panel de control digital', 'Sistema anti-colisión']
  },
  {
    id: '10',
    name: 'Estantería Modular Cube System',
    code: 'EM-010',
    category: 'estanterias',
    images: [
      'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 147,
      width: 147,
      depth: 33,
      unit: 'cm'
    },
    materials: ['MDF ecológico', 'Conectores metálicos', 'Acabado melamínico'],
    weight: 32,
    loadCapacity: 80,
    availableColors: ['Blanco', 'Roble', 'Wengué', 'Gris antracita'],
    price: 195,
    availability: 'in-stock',
    stock: 22,
    careInstructions: [
      'Limpiar con paño húmedo',
      'Evitar productos abrasivos',
      'Verificar conectores cada 3 meses',
      'No exceder peso por compartimento'
    ],
    description: 'Sistema modular de 9 cubos que permite crear configuraciones personalizadas según necesidades.',
    features: ['9 compartimentos', 'Sistema modular', 'Montaje sin herramientas', 'Expandible']
  },
  {
    id: '11',
    name: 'Sofá Cama Convertible Premium',
    code: 'SC-011',
    category: 'sofas',
    images: [
      'https://images.pexels.com/photos/6585598/pexels-photo-6585598.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 90,
      width: 210,
      depth: 95,
      unit: 'cm'
    },
    materials: ['Tela Jacquard', 'Espuma viscoelástica', 'Estructura de eucalipto', 'Mecanismo alemán'],
    weight: 68,
    loadCapacity: 250,
    availableColors: ['Gris claro', 'Azul petróleo', 'Terracota', 'Verde salvia'],
    price: 890,
    availability: 'in-stock',
    stock: 6,
    careInstructions: [
      'Aspirar semanalmente con cepillo suave',
      'Limpiar manchas con productos específicos',
      'Rotar cojines mensualmente',
      'Lubricar mecanismo cada 6 meses'
    ],
    description: 'Sofá cama de 3 plazas con mecanismo de apertura fácil y colchón de espuma viscoelástica.',
    features: ['Mecanismo click-clack', 'Colchón 14cm', 'Almacenaje interno', 'Patas de madera maciza']
  },
  {
    id: '12',
    name: 'Archivador Rodante Compacto',
    code: 'AR-012',
    category: 'archivadores',
    images: [
      'https://images.pexels.com/photos/5466271/pexels-photo-5466271.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6176726/pexels-photo-6176726.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7005647/pexels-photo-7005647.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 67,
      width: 39,
      depth: 55,
      unit: 'cm'
    },
    materials: ['Acero laminado', 'Pintura epóxica', 'Ruedas de nylon'],
    weight: 18,
    loadCapacity: 40,
    availableColors: ['Blanco', 'Negro', 'Gris metalizado'],
    price: 145,
    availability: 'in-stock',
    stock: 28,
    careInstructions: [
      'Limpiar con paño húmedo',
      'Lubricar ruedas cada 3 meses',
      'No sobrecargar cajones',
      'Verificar frenos regularmente'
    ],
    description: 'Archivador móvil de 3 cajones con ruedas y freno, perfecto para espacios reducidos.',
    features: ['3 cajones A4/Oficio', 'Ruedas con freno', 'Cerradura opcional', 'Diseño compacto']
  },
  {
    id: '13',
    name: 'Silla de Visitas Apilable',
    code: 'SV-013',
    category: 'sillas',
    images: [
      'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/586730/pexels-photo-586730.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 82,
      width: 54,
      depth: 52,
      unit: 'cm'
    },
    materials: ['Polipropileno reciclado', 'Acero cromado', 'Almohadilla opcional'],
    weight: 4.5,
    loadCapacity: 120,
    availableColors: ['Negro', 'Blanco', 'Gris', 'Azul', 'Rojo'],
    price: 85,
    availability: 'in-stock',
    stock: 45,
    careInstructions: [
      'Limpiar con agua y jabón neutro',
      'Secar completamente después de limpiar',
      'Apilar máximo 8 unidades',
      'Verificar patas regularmente'
    ],
    description: 'Silla de visitas ligera y apilable, ideal para salas de reuniones y espacios multiusos.',
    features: ['Apilable hasta 8 unidades', 'Material reciclado', 'Diseño ergonómico', 'Múltiples colores']
  },
  {
    id: '14',
    name: 'Mesa Plegable Multiusos',
    code: 'MP-014',
    category: 'mesas',
    images: [
      'https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 74,
      width: 180,
      depth: 75,
      unit: 'cm'
    },
    materials: ['Melamina resistente', 'Acero galvanizado', 'Bisagras reforzadas'],
    weight: 24,
    loadCapacity: 75,
    availableColors: ['Haya', 'Blanco', 'Gris claro'],
    price: 165,
    availability: 'in-stock',
    stock: 16,
    careInstructions: [
      'Limpiar superficie con paño húmedo',
      'Lubricar bisagras cada 6 meses',
      'Almacenar en posición vertical',
      'Verificar mecanismo de plegado'
    ],
    description: 'Mesa plegable versátil para eventos, reuniones y espacios que requieren flexibilidad.',
    features: ['Plegado rápido', 'Patas ajustables', 'Superficie resistente', 'Fácil almacenaje']
  },
  {
    id: '15',
    name: 'Escritorio Ejecutivo Clásico',
    code: 'EE-015',
    category: 'escritorios',
    images: [
      'https://images.pexels.com/photos/4050411/pexels-photo-4050411.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7005498/pexels-photo-7005498.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6801642/pexels-photo-6801642.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    dimensions: {
      height: 76,
      width: 180,
      depth: 90,
      unit: 'cm'
    },
    materials: ['Madera de cerezo', 'Cuero genuino', 'Herrajes de bronce'],
    weight: 75,
    loadCapacity: 120,
    availableColors: ['Cerezo natural', 'Caoba', 'Nogal oscuro'],
    price: 1450,
    availability: 'low-stock',
    stock: 2,
    careInstructions: [
      'Pulir con cera para madera mensualmente',
      'Usar posavasos y protectores',
      'Evitar exposición directa al sol',
      'Limpiar cuero con productos específicos'
    ],
    description: 'Escritorio ejecutivo de lujo con acabados en madera noble y detalles en cuero genuino.',
    features: ['Tapa de cuero', '7 cajones', 'Cerradura central', 'Acabado artesanal']
  }
];

export const categories = [
  { id: 'all', name: 'Todos los productos', count: products.length },
  { id: 'sillas', name: 'Sillas', count: products.filter(p => p.category === 'sillas').length },
  { id: 'mesas', name: 'Mesas', count: products.filter(p => p.category === 'mesas').length },
  { id: 'escritorios', name: 'Escritorios', count: products.filter(p => p.category === 'escritorios').length },
  { id: 'estanterias', name: 'Estanterías', count: products.filter(p => p.category === 'estanterias').length },
  { id: 'sofas', name: 'Sofás', count: products.filter(p => p.category === 'sofas').length },
  { id: 'archivadores', name: 'Archivadores', count: products.filter(p => p.category === 'archivadores').length },
];

export const allMaterials = Array.from(new Set(products.flatMap(p => p.materials)));