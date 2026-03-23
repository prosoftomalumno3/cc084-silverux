export const demoUser = { id: 'demo-001', email: 'demo@silverux.com', role: 'pro' }

export const demoScans = [
  {
    id: 'scan-001', url: 'https://farmacia-online.es', overall_score: 42, status: 'completed',
    created_at: '2026-03-19T14:00:00Z',
    ux_score: 38, copy_score: 46,
    issues: {
      critical: [
        { type: 'ux', title: 'Contraste insuficiente en textos secundarios', detail: 'Ratio 2.8:1 (mínimo 4.5:1 WCAG AA). Los textos en gris claro sobre fondo blanco son ilegibles para personas con presbicia.', impact: 'Alto' },
        { type: 'ux', title: 'Áreas de clic demasiado pequeñas', detail: 'Botón "Añadir al carrito": 28x24px. Mínimo recomendado para seniors: 44x44px.', impact: 'Alto' },
        { type: 'copy', title: 'Lenguaje edadista detectado', detail: '"Especial para abuelos" — estereotipo. Usar "Diseñado para todas las edades" o "Fácil de usar".', impact: 'Alto' },
      ],
      warnings: [
        { type: 'ux', title: 'Fuente inferior a 16px', detail: 'Tamaño base: 14px. Seniors necesitan mínimo 16px para lectura cómoda.', impact: 'Medio' },
        { type: 'copy', title: 'Falta transparencia en precios', detail: 'El precio final no incluye IVA visible. Los Baby Boomers valoran la claridad total en precios.', impact: 'Medio' },
        { type: 'ux', title: 'Formulario sin etiquetas visibles', detail: 'Campos con placeholders que desaparecen al escribir. Usar etiquetas fijas para evitar confusión.', impact: 'Medio' },
      ],
      passed: [
        { type: 'ux', title: 'Navegación principal visible', detail: 'Menú horizontal con etiquetas claras y jerarquía lógica.' },
        { type: 'copy', title: 'Número de teléfono visible', detail: 'Teléfono de atención al cliente en header. Genera confianza en audiencia senior.' },
      ]
    },
    recommendations: [
      'Aumentar contraste de textos secundarios a mínimo 4.5:1',
      'Agrandar áreas de clic a mínimo 44x44px en botones de acción',
      'Reemplazar lenguaje edadista por terminología inclusiva',
      'Aumentar tamaño base de fuente a 16px mínimo',
      'Mostrar precios finales con IVA incluido de forma prominente',
    ]
  },
  {
    id: 'scan-002', url: 'https://seguros-vida-senior.com', overall_score: 71, status: 'completed',
    created_at: '2026-03-18T10:30:00Z',
    ux_score: 75, copy_score: 67,
    issues: {
      critical: [{ type: 'copy', title: 'Tácticas de presión temporal', detail: '"Esta oferta expira en 24h" — técnica de presión inaceptable para audiencia senior. Vulnera principios de marketing ético.', impact: 'Alto' }],
      warnings: [{ type: 'ux', title: 'Carrusel automático distrae', detail: 'Los carruseles con rotación automática confunden a seniors.', impact: 'Medio' }],
      passed: [
        { type: 'ux', title: 'Fuente legible (18px)', detail: 'Buen tamaño base.' },
        { type: 'ux', title: 'Botones grandes (48x48px)', detail: 'Áreas de clic adecuadas.' },
        { type: 'copy', title: 'Testimonio con personas reales', detail: 'Uso de testimonios auténticos genera confianza.' },
      ]
    },
    recommendations: ['Eliminar tácticas de urgencia artificial', 'Pausar carruseles automáticos']
  },
]

export const demoStats = { totalScans: 12, avgScore: 54, issuesFound: 38, issuesFixed: 14 }
export const demoProjects = demoScans
export const demoAnalytics = demoStats
