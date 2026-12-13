const PRODUCTS = [
{id:1,name:"Notebook Pro 15",category:"Notebooks",price:4299.90,old:4799.90,emoji:"💻",rating:4.9,description:"Notebook de alto desempenho com SSD de 512 GB, 16 GB RAM e tela Full HD.",tag:"Mais vendido"},
{id:2,name:"PC Gamer RTX",category:"Computadores",price:5899.00,old:6399,emoji:"🖥️",rating:4.8,description:"Desktop gamer com placa gráfica dedicada, ótimo para jogos e criação.",tag:"Oferta"},
{id:3,name:"Teclado Mecânico RGB",category:"Periféricos",price:289.90,old:349.90,emoji:"⌨️",rating:4.7,description:"Teclado mecânico com iluminação RGB e teclas de resposta rápida.",tag:"Destaque"},
{id:4,name:"Mouse Óptico Pro",category:"Periféricos",price:119.90,old:149.90,emoji:"🖱️",rating:4.6,description:"Mouse ergonômico de alta precisão com ajuste de DPI.",tag:"Oferta"},
{id:5,name:"SSD NVMe 1 TB",category:"Componentes",price:499.90,old:579.90,emoji:"💾",rating:4.9,description:"Armazenamento ultrarrápido para acelerar seu computador.",tag:"Destaque"},
{id:6,name:"Memória RAM 16 GB",category:"Componentes",price:329.90,old:379.90,emoji:"🧩",rating:4.8,description:"Módulo de memória DDR4 de 16 GB para melhor multitarefa.",tag:"Novo"},
{id:7,name:"Monitor 27 polegadas",category:"Monitores",price:1199.90,old:1399.90,emoji:"🖥️",rating:4.7,description:"Monitor IPS Full HD com cores vivas e design elegante.",tag:"Oferta"},
{id:8,name:"Headset Surround",category:"Periféricos",price:259.90,old:319.90,emoji:"🎧",rating:4.5,description:"Headset confortável com microfone e áudio imersivo.",tag:"Destaque"}
];
const SERVICES = [
{id:"s1",name:"Formatação e instalação",emoji:"🛠️",price:120,desc:"Formatação, instalação do sistema operacional, drivers e configuração inicial."},
{id:"s2",name:"Manutenção preventiva",emoji:"🔧",price:160,desc:"Limpeza interna, análise de temperatura e revisão dos componentes."},
{id:"s3",name:"Configuração de redes",emoji:"🌐",price:190,desc:"Configuração de roteadores, Wi-Fi, compartilhamento e rede local."},
{id:"s4",name:"Cabeamento estruturado",emoji:"🔌",price:250,desc:"Organização e instalação de pontos de rede para residências e empresas."},
{id:"s5",name:"Segurança digital",emoji:"🛡️",price:150,desc:"Verificação de segurança, antivírus e boas práticas de proteção."},
{id:"s6",name:"Suporte remoto",emoji:"🧑‍💻",price:80,desc:"Atendimento remoto para diagnóstico e resolução de problemas."}
];
const RENTALS = [
{id:"r1",name:"Notebook corporativo",emoji:"💻",price:95,unit:"dia",desc:"Notebook para trabalho, cursos, reuniões e eventos."},
{id:"r2",name:"Projetor Full HD",emoji:"📽️",price:130,unit:"dia",desc:"Projetor para apresentações, treinamentos e eventos."},
{id:"r3",name:"Servidor de entrada",emoji:"🗄️",price:280,unit:"dia",desc:"Servidor para testes, laboratórios e projetos temporários."},
{id:"r4",name:"Roteador profissional",emoji:"📡",price:45,unit:"dia",desc:"Roteador de alto desempenho para eventos e redes temporárias."}
];
