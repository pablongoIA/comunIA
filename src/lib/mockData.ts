export const MOCK_USERS = [
  { id: '1', name: 'Super Admin', email: 'admin@kastor.cl', role: 'ADMIN' },
  { id: '2', name: 'Camilo Perez', email: 'camilo.perez@gmail.com', role: 'RESIDENT', unitId: 'unit101', status: 'VERIFIED' },
  { id: '3', name: 'Marta Lopez', email: 'marta@gmail.com', role: 'RESIDENT', unitId: 'unit102', status: 'VERIFIED' },
  { id: '4', name: 'Pedro (Admin Comité)', email: 'pedro@alerces.cl', role: 'COMMUNITY_ADMIN', status: 'VERIFIED' },
  { id: '5', name: 'Laura Martinez', email: 'laura@gmail.com', role: 'RESIDENT', unitId: 'unit103', status: 'VERIFIED' },
  { id: '6', name: 'Diego Torres', email: 'diego@gmail.com', role: 'RESIDENT', unitId: 'unit104', status: 'PENDING' },
  { id: '7', name: 'Ana Silva', email: 'ana@gmail.com', role: 'RESIDENT', unitId: 'unit105', status: 'VERIFIED' },
  { id: '8', name: 'Luis Gomez', email: 'luis@gmail.com', role: 'RESIDENT', unitId: 'unit106', status: 'VERIFIED' },
  { id: '9', name: 'Carmen Rojas', email: 'carmen@gmail.com', role: 'RESIDENT', unitId: 'unit107', status: 'VERIFIED' },
  { id: '10', name: 'Jorge Diaz', email: 'jorge@gmail.com', role: 'RESIDENT', unitId: 'unit108', status: 'VERIFIED' },
];

export const MOCK_COMMUNITIES = [
  { id: 'comm-1', name: 'Edificio Los Alerces', address: 'Av. Providencia 1234', unitCount: 45 },
  { id: 'comm-2', name: 'Condominio Las Brisas', address: 'Las Arañas 554', unitCount: 120 },
  { id: 'comm-3', name: 'Torre Central', address: 'Alameda 4321', unitCount: 200 },
  { id: 'comm-4', name: 'Altos del Parque', address: 'San Carlos de Apoquindo 987', unitCount: 60 },
  { id: 'comm-5', name: 'Edificio Vista Andes', address: 'Av. Kennedy 5678', unitCount: 85 },
  { id: 'comm-6', name: 'Condominio La Dehesa', address: 'El Rodeo 112', unitCount: 40 },
  { id: 'comm-7', name: 'Torres del Pacifico', address: 'Av. Marina 221', unitCount: 150 },
  { id: 'comm-8', name: 'Parque Los Reyes', address: 'Balmaceda 55', unitCount: 70 },
  { id: 'comm-9', name: 'Edificio Libertador', address: 'O"Higgins 899', unitCount: 110 },
  { id: 'comm-10', name: 'Condominio Sol Oriente', address: 'Vicuña Mackenna 332', unitCount: 95 },
];

export const MOCK_UNITS = [
  { id: 'unit101', number: '101', community: 'Edificio Los Alerces', resident: 'Camilo Perez' },
  { id: 'unit102', number: '102', community: 'Edificio Los Alerces', resident: 'Marta Lopez' },
  { id: 'unit103', number: '103', community: 'Edificio Los Alerces', resident: 'Laura Martinez' },
  { id: 'unit104', number: '104', community: 'Edificio Los Alerces', resident: 'Diego Torres' },
  { id: 'unit105', number: '105', community: 'Condominio Las Brisas', resident: 'Ana Silva' },
  { id: 'unit106', number: '106', community: 'Condominio Las Brisas', resident: 'Luis Gomez' },
  { id: 'unit107', number: '107', community: 'Torre Central', resident: 'Carmen Rojas' },
  { id: 'unit108', number: '108', community: 'Torre Central', resident: 'Jorge Diaz' },
  { id: 'unit109', number: '109', community: 'Altos del Parque', resident: 'Sin asignar' },
  { id: 'unit110', number: '110', community: 'Altos del Parque', resident: 'Sin asignar' },
];

export const MOCK_TICKETS = [
  {
    id: 'ticket-1', codigo: 'TICKET-10250', title: 'Duda sobre el cobro de agua', description: 'El gasto común viene muy alto este mes, por favor revisar.',
    status: 'IN_PROGRESS', priority: 'MEDIUM', category: 'EXPENSES', creatorId: '2', assigneeId: '1',
    creator: { id: '2', name: 'Camilo Perez', email: 'camilo.perez@gmail.com' }, assignee: { id: '1', name: 'Super Admin', email: 'admin@kastor.cl' },
    community: { name: 'Edificio Los Alerces' },
    messages: [
      { id: 'msg-1', senderType: 'RESIDENT', senderEmail: 'camilo.perez@gmail.com', content: 'Hola, tengo una duda sobre el gasto de agua de este mes.', createdAt: new Date(Date.now() - 3600000).toISOString() },
      { id: 'msg-2', senderType: 'ADMIN', senderEmail: 'admin@kastor.cl', content: 'Revisaremos la lectura de su medidor y le informaremos a la brevedad.', createdAt: new Date(Date.now() - 1800000).toISOString() }
    ],
    updatedAt: new Date().toISOString(), createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'ticket-2', codigo: 'TICKET-99234', title: 'Ruido molesto en depto 102', description: 'Tienen música muy fuerte a altas horas.',
    status: 'NEW', priority: 'HIGH', category: 'COMPLAINT', creatorId: '2', assigneeId: null,
    creator: { id: '2', name: 'Camilo Perez', email: 'camilo.perez@gmail.com' }, community: { name: 'Edificio Los Alerces' },
    messages: [ { id: 'msg-3', senderType: 'RESIDENT', senderEmail: 'camilo.perez@gmail.com', content: 'Tienen música muy fuerte a altas horas.', createdAt: new Date(Date.now() - 86400000).toISOString() } ],
    updatedAt: new Date(Date.now() - 86400000).toISOString(), createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'ticket-3', codigo: 'TICKET-11345', title: 'Foco quemado en pasillo piso 1', description: 'Favor solicitar al conserje cambiar la bombilla.',
    status: 'RESOLVED', priority: 'LOW', category: 'MAINTENANCE', creatorId: '3', assigneeId: '1',
    creator: { id: '3', name: 'Marta Lopez', email: 'marta@gmail.com' }, assignee: { id: '1', name: 'Super Admin', email: 'admin@kastor.cl' }, community: { name: 'Edificio Los Alerces' },
    messages: [ { id: 'msg-4', senderType: 'ADMIN', senderEmail: 'admin@kastor.cl', content: 'Foco reemplazado exitosamente.', createdAt: new Date(Date.now() - 186400000).toISOString() } ],
    updatedAt: new Date(Date.now() - 186400000).toISOString(), createdAt: new Date(Date.now() - 190000000).toISOString(),
  },
  {
      id: 'ticket-4', codigo: 'TICKET-12456', title: 'Reserva de Quincho', description: 'Quisiera reservar el quincho para el viernes.',
      status: 'NEW', priority: 'LOW', category: 'OTHER', creatorId: '5', assigneeId: null,
      creator: { id: '5', name: 'Laura Martinez', email: 'laura@gmail.com' }, community: { name: 'Edificio Los Alerces' },
      messages: [], updatedAt: new Date().toISOString(), createdAt: new Date().toISOString(),
  },
  {
      id: 'ticket-5', codigo: 'TICKET-99887', title: 'Portón eléctrico no abre', description: 'El control remoto no funciona con el portón de visitas.',
      status: 'HIGH', priority: 'HIGH', category: 'MAINTENANCE', creatorId: '7', assigneeId: '1',
      creator: { id: '7', name: 'Ana Silva', email: 'ana@gmail.com' }, assignee: { id: '1', name: 'Super Admin', email: 'admin@kastor.cl' }, community: { name: 'Condominio Las Brisas' },
      messages: [ { id: 'msg-5', senderType: 'RESIDENT', senderEmail: 'ana@gmail.com', content: 'Intento salir y no abre', createdAt: new Date().toISOString() }], updatedAt: new Date().toISOString(), createdAt: new Date().toISOString(),
  },
  {
      id: 'ticket-6', codigo: 'TICKET-44567', title: 'Consulta asamblea', description: '¿Cuándo envían el acta de la última asamblea?',
      status: 'RESOLVED', priority: 'LOW', category: 'OTHER', creatorId: '10', assigneeId: '4',
      creator: { id: '10', name: 'Jorge Diaz', email: 'jorge@gmail.com' }, assignee: { id: '4', name: 'Pedro (Admin Comité)', email: 'pedro@alerces.cl' }, community: { name: 'Torre Central' },
      messages: [], updatedAt: new Date(Date.now() - 500000000).toISOString(), createdAt: new Date(Date.now() - 500000000).toISOString(),
  },
  {
      id: 'ticket-7', codigo: 'TICKET-11223', title: 'Ascensor B trabado', description: 'El ascensor no baja del piso 8.',
      status: 'IN_PROGRESS', priority: 'HIGH', category: 'MAINTENANCE', creatorId: '9', assigneeId: '1',
      creator: { id: '9', name: 'Carmen Rojas', email: 'carmen@gmail.com' }, assignee: { id: '1', name: 'Super Admin', email: 'admin@kastor.cl' }, community: { name: 'Torre Central' },
      messages: [], updatedAt: new Date().toISOString(), createdAt: new Date().toISOString(),
  },
  {
      id: 'ticket-8', codigo: 'TICKET-55667', title: 'Estacionamiento ocupado', description: 'Hay un auto estacionado en mi lugar.',
      status: 'NEW', priority: 'MEDIUM', category: 'COMPLAINT', creatorId: '8', assigneeId: null,
      creator: { id: '8', name: 'Luis Gomez', email: 'luis@gmail.com' }, community: { name: 'Condominio Las Brisas' },
      messages: [], updatedAt: new Date().toISOString(), createdAt: new Date().toISOString(),
  },
   {
      id: 'ticket-9', codigo: 'TICKET-77889', title: 'Gotera en techo', description: 'Por las lluvias recientes, hay una gotera en el pasillo.',
      status: 'IN_PROGRESS', priority: 'HIGH', category: 'MAINTENANCE', creatorId: '6', assigneeId: '1',
      creator: { id: '6', name: 'Diego Torres', email: 'diego@gmail.com' }, assignee: { id: '1', name: 'Super Admin', email: 'admin@kastor.cl' }, community: { name: 'Edificio Los Alerces' },
      messages: [], updatedAt: new Date().toISOString(), createdAt: new Date().toISOString(),
  },
  {
      id: 'ticket-10', codigo: 'TICKET-33445', title: 'Clave de acceso', description: 'Olvidé mi clave para el portal de gastos comunes.',
      status: 'RESOLVED', priority: 'LOW', category: 'OTHER', creatorId: '2', assigneeId: '1',
      creator: { id: '2', name: 'Camilo Perez', email: 'camilo.perez@gmail.com' }, assignee: { id: '1', name: 'Super Admin', email: 'admin@kastor.cl' }, community: { name: 'Edificio Los Alerces' },
      messages: [ { id: 'msg-6', senderType: 'ADMIN', senderEmail: 'admin@kastor.cl', content: 'Se ha reiniciado su clave.', createdAt: new Date().toISOString() }], updatedAt: new Date().toISOString(), createdAt: new Date().toISOString(),
  }
];

export const MOCK_EXPENSES = [
  { id: 'exp-1', month: '2023-11', amount: 45000, status: 'PENDING', unit: { number: '101' }, community: { name: 'Edificio Los Alerces' }, createdAt: new Date().toISOString() },
  { id: 'exp-2', month: '2023-10', amount: 42000, status: 'PAID', unit: { number: '101' }, community: { name: 'Edificio Los Alerces' }, createdAt: new Date().toISOString() },
  { id: 'exp-3', month: '2023-09', amount: 43500, status: 'PAID', unit: { number: '101' }, community: { name: 'Edificio Los Alerces' }, createdAt: new Date().toISOString() },
  { id: 'exp-4', month: '2023-11', amount: 55000, status: 'PENDING', unit: { number: '102' }, community: { name: 'Edificio Los Alerces' }, createdAt: new Date().toISOString() },
  { id: 'exp-5', month: '2023-10', amount: 54000, status: 'PAID', unit: { number: '102' }, community: { name: 'Edificio Los Alerces' }, createdAt: new Date().toISOString() },
  { id: 'exp-6', month: '2023-11', amount: 39000, status: 'PENDING', unit: { number: '105' }, community: { name: 'Condominio Las Brisas' }, createdAt: new Date().toISOString() },
  { id: 'exp-7', month: '2023-10', amount: 39000, status: 'PAID', unit: { number: '105' }, community: { name: 'Condominio Las Brisas' }, createdAt: new Date().toISOString() },
  { id: 'exp-8', month: '2023-11', amount: 62000, status: 'PENDING', unit: { number: '107' }, community: { name: 'Torre Central' }, createdAt: new Date().toISOString() },
  { id: 'exp-9', month: '2023-11', amount: 85000, status: 'PENDING', unit: { number: '108' }, community: { name: 'Torre Central' }, createdAt: new Date().toISOString() },
  { id: 'exp-10', month: '2023-10', amount: 82000, status: 'PAID', unit: { number: '108' }, community: { name: 'Torre Central' }, createdAt: new Date().toISOString() },
];

export const MOCK_ANNOUNCEMENTS = [
  { id: 'news-1', title: 'Corte de agua programado', content: 'El próximo martes habrá un corte de agua desde las 10:00 hasta las 14:00.', community: { name: 'Edificio Los Alerces' }, createdAt: new Date().toISOString() },
  { id: 'news-2', title: 'Nueva directiva', content: 'Informamos que se ha constituido la nueva directiva del comité.', community: { name: 'Edificio Los Alerces' }, createdAt: new Date(Date.now() - 864000000).toISOString() },
  { id: 'news-3', title: 'Mantención de ascensores', content: 'Los ascensores estaran en mantención preventiva el jueves.', community: { name: 'Condominio Las Brisas' }, createdAt: new Date(Date.now() - 1864000000).toISOString() },
  { id: 'news-4', title: 'Gasto común', content: 'Se recuerda el pago del gasto común antes del 5 de cada mes.', community: { name: 'Torre Central' }, createdAt: new Date().toISOString() },
  { id: 'news-5', title: 'Reglamento de convivencia', content: 'Se ha actualizado el reglamento. Favor pasar a consejería por su copia.', community: { name: 'Torre Central' }, createdAt: new Date().toISOString() },
  { id: 'news-6', title: 'Cuidado de jardines', content: 'Se prohíbe pisar el pasto recién sembrado en el patio central.', community: { name: 'Condominio Las Brisas' }, createdAt: new Date().toISOString() },
  { id: 'news-7', title: 'Horario de piscina', content: 'La piscina estará abierta de 11:00 a 20:00 hrs.', community: { name: 'Altos del Parque' }, createdAt: new Date().toISOString() },
  { id: 'news-8', title: 'Fumigación de espacios comunes', content: 'Este viernes se realizará fumigación. Evitar zonas verdes.', community: { name: 'Edificio Los Alerces' }, createdAt: new Date().toISOString() },
  { id: 'news-9', title: 'Pago de contribuciones', content: 'Recuerden que vence el plazo para el pago de contribuciones.', community: { name: 'Condominio La Dehesa' }, createdAt: new Date().toISOString() },
  { id: 'news-10', title: 'Clases de yoga gratuitas', content: 'Desde este sábado tendremos clases de yoga en el salón múltiple.', community: { name: 'Edificio Los Alerces' }, createdAt: new Date().toISOString() },
];

export const MOCK_LOGS = [
  { id: 'log-1', messageId: '<89379234@mail.gmail.com>', from: 'vecino@gmail.com', status: 'SUCCESS', processed: true, outcome: 'Nuevo Ticket creado: TICKET-11111', createdAt: new Date().toISOString() },
  { id: 'log-2', messageId: '<89379235@mail.gmail.com>', from: 'spam@bot.com', status: 'DUPLICATE', processed: true, outcome: 'Bloqueo anti-spam (5 mins)', createdAt: new Date().toISOString() },
  { id: 'log-3', messageId: '<89379236@mail.gmail.com>', from: 'juan@gmail.com', status: 'SUCCESS', processed: true, outcome: 'Reply adjunto al TICKET-10250', createdAt: new Date().toISOString() },
  { id: 'log-4', messageId: '<89379237@mail.gmail.com>', from: 'marta@gmail.com', status: 'SUCCESS', processed: true, outcome: 'Nuevo Ticket creado: TICKET-11345', createdAt: new Date().toISOString() },
  { id: 'log-5', messageId: '<89379238@mail.gmail.com>', from: 'desconocido@x.com', status: 'ERROR', processed: false, outcome: 'Usuario no registrado en base de datos', createdAt: new Date().toISOString() },
  { id: 'log-6', messageId: '<89379239@mail.gmail.com>', from: 'ana@gmail.com', status: 'SUCCESS', processed: true, outcome: 'Nuevo Ticket creado: TICKET-99887', createdAt: new Date().toISOString() },
  { id: 'log-7', messageId: '<89379240@mail.gmail.com>', from: 'carmen@gmail.com', status: 'DUPLICATE', processed: true, outcome: 'Mensaje repetido, descartado', createdAt: new Date().toISOString() },
  { id: 'log-8', messageId: '<89379241@mail.gmail.com>', from: 'camilo.perez@gmail.com', status: 'SUCCESS', processed: true, outcome: 'Nuevo Ticket creado: TICKET-10250', createdAt: new Date().toISOString() },
  { id: 'log-9', messageId: '<89379242@mail.gmail.com>', from: 'diego@gmail.com', status: 'SUCCESS', processed: true, outcome: 'Nuevo Ticket creado: TICKET-77889', createdAt: new Date().toISOString() },
  { id: 'log-10', messageId: '<89379243@mail.gmail.com>', from: 'luis@gmail.com', status: 'SUCCESS', processed: true, outcome: 'Nuevo Ticket creado: TICKET-55667', createdAt: new Date().toISOString() },
];
