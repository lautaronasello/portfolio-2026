import { AIProject } from '@/types/project';

export const aiProjectsData: AIProject[] = [
  {
    id: 'dise-ingenieria',
    title: 'Agente de reporte y publicación — Plásticos Dise',
    sector: 'Manufactura & Reportes',
    n8nTools: [
      'Google Sheets',
      'HTTP Request',
      'Webhook',
      'JavaScript',
      'ChatGPT Model',
      'NestJS',
    ],
    problem:
      'La planta de producción de Plásticos Dise generaba reportes diarios de producción que implicaban búsquedas y consultas tediosas para el operario. Además, el reporte se debía subir a la plataforma Poka con comentarios específicos para mantener un registro de cada lote producido.',
    solution:
      'Creé un flujo que permite acceder a la base de datos de Dise, buscar el lote, obtener el historial de publicaciones de Poka y generar un reporte específico predefinido por el gerente de operaciones para luego subirlo a la plataforma con los comentarios correspondientes, agilizando la carga diaria.',
    roleHighlights: [
      'Creé el backend necesario en NestJS para el formateo y obtención de datos de Dise.',
      'Creación de instrucciones de sistema con tono profesional y empático, ajustado al perfil del operario.',
      'Carga de contexto: base de datos de Dise con el detalle de cada lote producido.',
      'Flujo de nodos en n8n para generar reportes específicos predefinidos por el gerente de operaciones para luego subirlo a la plataforma Poka.',
      'Integración con la API de Poka para subir el reporte generado a la plataforma.',
      'Integración con Google Sheets para registrar y almacenar los reportes generados.',
    ],
  },
  {
    id: 'agente-segufer',
    title: 'Agente de soporte técnico y reporte de problemas — Segufer',
    sector: 'Seguridad Industrial',
    n8nTools: [
      'Google Sheets',
      'Webhook',
      'HTTP Request',
      'JavaScript',
      'Gmail',
    ],
    problem:
      'Segufer posee máquinas expendedoras de elementos de seguridad industrial. Muchas veces estas máquinas tienen problemas con la dispensación de productos o los operarios no están familiarizados con su uso o con la utilización de los elementos de seguridad.',
    solution:
      'Configuré un agente de soporte que permite a los usuarios resolver sus dudas y tomar reportes realizados por personal humano. Esto mejoró la velocidad de respuesta ante consultas sobre el uso de la máquina o elementos y agilizó la atención de incidentes.',
    roleHighlights: [
      'Instrucciones orientadas a resolución de problemas, capacidad de responder preguntas sobre los productos y el funcionamiento de la máquina.',
      'Flujo n8n para tomar reportes realizados por personal humano.',
      'Integración con Google Sheets para registrar y almacenar los reportes generados.',
      'Notificación automática por Gmail al vendedor cuando se cierra una intención de compra.',
    ],
  },
  {
    id: 'agente-ventas-coc',
    title: 'Agente de ventas — Círculo Odontológico Córdoba',
    sector: 'Salud & Escuela',
    n8nTools: [
      'Ai agent',
      'WhatsApp',
      'Google Sheets',
      'Supabase',
      'Information Extractor',
      'Google Documents',
    ],
    problem:
      'El Círculo Odontológico Córdoba posee un amplio catálogo de servicios y el personal de ventas no lograba acompañar la demanda de consultas de los clientes. Esto generaba demoras en la respuesta y potenciales pérdidas de ventas.',
    solution:
      'Creé un agente especializado capaz de responder consultas sobre cursos, eventos y servicios, con capacidad de gestionar pre-inscripciones y pagos, integrándose con WhatsApp, Google Sheets y Supabase para centralizar y automatizar el flujo completo de ventas y administración.',
    roleHighlights: [
      'Instrucciones técnicas detalladas con información sobre servicios, eventos y cursos.',
      'Uso de la API de Google Sheets para registrar y almacenar las consultas y pre-inscripciones de los clientes.',
      'Uso de la API de Supabase para registrar y almacenar los cursos y campañas creadas por el COC.',
      'Configuración de LLM para clasificación de consultas.',
      'Flujos de n8n para gestionar consultas y pre-inscripciones.',
    ],
  },
];
