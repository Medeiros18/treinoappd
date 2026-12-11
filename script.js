
const GROUP_INFO={
  'Peito':'Peitoral maior e menor, com ajuda de ombro anterior e tríceps.',
  'Costas':'Dorsais, trapézio, romboides e lombar, com ajuda de bíceps.',
  'Ombro':'Deltoides anterior, lateral e posterior.',
  'Bíceps':'Bíceps braquial, braquial e braquiorradial.',
  'Tríceps':'Tríceps braquial (cabeças longa, lateral e medial).',
  'Perna':'Quadríceps, posteriores de coxa, adutores e panturrilha.',
  'Glúteo':'Glúteo máximo, médio e mínimo.',
  'Core':'Reto abdominal, oblíquos e transverso.',
  'Hyrox':'Corpo inteiro, com foco em condicionamento e resistência.'
};
const GROUPS=Object.keys(GROUP_INFO);
// [grupo, nome, equipamento, passos (separados por |), dica, variações]
const RAW=[
['Peito','Supino reto com barra','Barra','Deite no banco com os olhos alinhados à barra, escápulas juntas e pés firmes no chão.|Desça a barra com controle até a parte média do peito, cotovelos a cerca de 45° do tronco.|Empurre até estender os braços, sem travar os cotovelos.','Mantenha as escápulas coladas no banco durante toda a série.',['Supino reto com halteres','Supino inclinado com barra','Supino inclinado com halteres','Supino declinado com barra','Supino declinado com halteres','Supino no Smith','Supino reto na máquina','Supino com pegada neutra','Supino com pausa no peito']],
['Peito','Crucifixo reto com halteres','Halteres','Deite com os halteres acima do peito, palmas frente a frente e cotovelos levemente flexionados.|Abra os braços em arco até sentir o peito alongar.|Feche o movimento em arco, como se abraçasse uma árvore.','Não desça além da linha dos ombros para proteger a articulação.',['Crucifixo inclinado com halteres','Crucifixo declinado com halteres','Crucifixo na máquina (peck deck)','Crucifixo unilateral no cabo']],
['Peito','Crossover na polia alta','Cabo','Fique entre as polias com um pé à frente e o tronco levemente inclinado.|Com os cotovelos semiflexionados, leve as mãos para baixo e à frente até se cruzarem.|Volte devagar até alongar o peito.','Pense em juntar os cotovelos, não as mãos.',['Crossover na polia média','Crossover na polia baixa','Crossover unilateral','Crucifixo no cabo deitado']],
['Peito','Flexão de braço','Peso corporal','Apoie as mãos um pouco além da largura dos ombros, corpo alinhado da cabeça aos calcanhares.|Desça o peito até quase tocar o chão, cotovelos a 45°.|Empurre o chão até estender os braços, mantendo o abdômen contraído.','Se o quadril cair, reduza a amplitude ou apoie os joelhos.',['Flexão com pés elevados','Flexão inclinada (mãos elevadas)','Flexão com carga nas costas','Flexão arqueiro','Flexão com palmas','Flexão em argolas','Flexão declinada com pausa']],
['Peito','Mergulho nas paralelas (foco peito)','Peso corporal','Segure as barras, incline o tronco à frente e cruze os pés atrás.|Desça até os ombros ficarem na altura dos cotovelos.|Empurre para subir mantendo o tronco inclinado.','Quanto mais inclinado o tronco, mais peito e menos tríceps.',['Mergulho com carga','Mergulho assistido na máquina']],
['Peito','Pullover com halter','Halter','Deite transversal no banco segurando um halter com as duas mãos acima do peito.|Leve o halter para trás da cabeça com os braços semiestendidos.|Retorne até acima do peito contraindo o peitoral.','Mantenha as costelas baixas para não arquear a lombar.',['Pullover na polia','Pullover na máquina']],
['Peito','Chest press na máquina','Máquina','Ajuste o banco para que as manoplas fiquem na altura do meio do peito.|Empurre até estender os braços.|Retorne devagar sem deixar os pesos encostarem.','Ótimo para treinar perto da falha com segurança.',['Chest press unilateral','Chest press inclinado na máquina']],
['Peito','Svend press','Anilha','Segure uma anilha entre as palmas na altura do peito.|Estenda os braços à frente apertando a anilha.|Volte ao peito mantendo a pressão entre as mãos.','Aperte a anilha o tempo todo para manter o peito ativo.',[]],
 
['Costas','Barra fixa','Peso corporal','Segure a barra com pegada pronada, um pouco mais larga que os ombros.|Puxe o peito em direção à barra levando os cotovelos para baixo e para trás.|Desça controlando até estender os braços.','Comece o movimento tirando as escápulas de perto das orelhas.',['Barra fixa supinada (chin-up)','Barra fixa pegada neutra','Barra fixa com carga','Barra fixa assistida','Barra fixa pegada aberta','Barra fixa com pausa no topo']],
['Costas','Puxada frontal','Cabo','Sente com as coxas presas e segure a barra mais larga que os ombros.|Puxe a barra até a altura da clavícula com o peito aberto.|Suba devagar até alongar o dorso.','Evite balançar o tronco para trás para ganhar impulso.',['Puxada com triângulo','Puxada supinada','Puxada unilateral','Puxada com pegada neutra','Pulldown com braços estendidos','Puxada na máquina']],
['Costas','Remada curvada com barra','Barra','Com os joelhos semiflexionados e o tronco inclinado cerca de 45°, segure a barra.|Leve a barra em direção ao abdômen, cotovelos para trás.|Desça com controle mantendo a coluna neutra.','Olhe para o chão à frente, sem levantar o pescoço.',['Remada curvada supinada','Remada Pendlay','Remada curvada com halteres','Remada no Smith','Remada T-bar (cavalinho)']],
['Costas','Remada unilateral com halter (serrote)','Halter','Apoie um joelho e uma mão no banco, mantendo a coluna neutra.|Puxe o halter em direção ao quadril.|Desça alongando a dorsal sem girar o tronco.','Imagine puxar com o cotovelo, não com a mão.',['Remada unilateral no cabo','Remada unilateral na máquina']],
['Costas','Remada baixa no cabo','Cabo','Sente com os joelhos levemente flexionados e o peito aberto.|Puxe o triângulo até o abdômen unindo as escápulas.|Retorne devagar sem curvar as costas.','Faça uma pausa de um segundo com as escápulas unidas.',['Remada baixa com barra reta','Remada baixa unilateral','Remada sentada na máquina','Remada com peito apoiado na máquina']],
['Costas','Levantamento terra','Barra','Posicione a barra sobre o meio dos pés, mãos na largura dos ombros e coluna neutra.|Empurre o chão estendendo quadril e joelhos juntos, com a barra rente ao corpo.|Desça empurrando o quadril para trás e flexionando os joelhos.','Nunca arredonde a lombar; reduza a carga se isso acontecer.',['Terra sumô','Terra romeno','Terra com trap bar','Stiff com barra','Stiff com halteres','Good morning']],
['Costas','Face pull','Cabo','Ajuste a polia na altura do rosto e segure a corda.|Puxe a corda em direção ao rosto abrindo os cotovelos.|Retorne controlando o movimento.','Ótimo para a saúde dos ombros; use carga leve.',['Face pull com elástico']],
['Costas','Encolhimento com halteres','Halteres','Em pé, segure os halteres ao lado do corpo.|Eleve os ombros em direção às orelhas.|Desça devagar até alongar o trapézio.','Evite girar os ombros; suba e desça em linha reta.',['Encolhimento com barra','Encolhimento no Smith']],
['Costas','Hiperextensão','Banco','Posicione o quadril na borda do banco, pés presos.|Desça o tronco com a coluna neutra.|Suba até alinhar o corpo, sem hiperestender a lombar.','Suba até a linha do corpo, não além.',['Hiperextensão com carga','Hiperextensão 45°']],
 
['Ombro','Desenvolvimento militar com barra','Barra','Em pé, apoie a barra na altura da clavícula.|Empurre a barra acima da cabeça, contraindo glúteos e abdômen.|Desça até a clavícula com controle.','Passe a cabeça à frente da barra no topo do movimento.',['Desenvolvimento sentado com barra','Desenvolvimento no Smith','Push press']],
['Ombro','Desenvolvimento com halteres','Halteres','Sentado, segure os halteres na altura das orelhas.|Empurre até estender os braços sem bater os halteres.|Desça devagar até os cotovelos formarem 90°.','Mantenha o abdômen firme para não arquear a lombar.',['Desenvolvimento Arnold','Desenvolvimento unilateral','Desenvolvimento na máquina','Desenvolvimento sentado com pegada neutra']],
['Ombro','Elevação lateral com halteres','Halteres','Em pé, halteres ao lado do corpo e cotovelos levemente flexionados.|Eleve os braços lateralmente até a altura dos ombros.|Desça devagar sem balançar o corpo.','Leve os cotovelos, não as mãos, em direção ao teto.',['Elevação lateral no cabo','Elevação lateral inclinada','Elevação lateral na máquina','Elevação lateral unilateral apoiada']],
['Ombro','Elevação frontal com halteres','Halteres','Em pé, segure os halteres à frente das coxas.|Eleve um braço de cada vez até a altura dos ombros.|Desça com controle.','Evite impulso do quadril.',['Elevação frontal com barra','Elevação frontal na polia','Elevação frontal com anilha']],
['Ombro','Crucifixo inverso com halteres','Halteres','Incline o tronco à frente com os halteres abaixo do peito.|Abra os braços lateralmente apertando as escápulas.|Retorne devagar.','Cotovelos levemente flexionados e fixos durante toda a série.',['Crucifixo inverso na máquina','Crucifixo inverso no cabo','Crucifixo inverso inclinado no banco']],
['Ombro','Remada alta com barra','Barra','Segure a barra com pegada na largura dos ombros.|Suba a barra rente ao corpo até a altura do peito, cotovelos acima das mãos.|Desça controlando.','Não suba além da altura do peito se sentir desconforto no ombro.',['Remada alta com halteres','Remada alta no cabo']],
['Ombro','Landmine press','Barra','Segure a ponta da barra fixa no chão na altura do ombro.|Empurre a barra para cima e à frente até estender o braço.|Retorne com controle.','Boa opção para quem tem desconforto no desenvolvimento reto.',['Landmine press com as duas mãos']],
 
['Bíceps','Rosca direta com barra','Barra','Em pé, segure a barra com pegada supinada na largura dos ombros.|Flexione os cotovelos levando a barra até a altura do peito.|Desça devagar até estender os braços.','Cotovelos colados ao corpo, sem balançar o tronco.',['Rosca direta com barra EZ','Rosca direta no cabo','Rosca 21','Rosca com pegada aberta','Rosca com pegada fechada']],
['Bíceps','Rosca alternada com halteres','Halteres','Em pé, halteres ao lado do corpo com palmas para frente.|Flexione um braço de cada vez girando o punho para cima.|Desça devagar e alterne.','Gire o punho para cima durante a subida para ativar mais o bíceps.',['Rosca simultânea com halteres','Rosca martelo com halteres','Rosca martelo na corda','Rosca cross-body','Rosca inclinada no banco']],
['Bíceps','Rosca Scott','Barra EZ','Apoie os braços no banco Scott e segure a barra EZ.|Flexione os cotovelos até contrair o bíceps.|Desça devagar quase até estender os braços.','Não solte a parte de baixo; é onde o bíceps trabalha mais alongado.',['Rosca Scott com halter','Rosca Scott na máquina','Rosca Scott no cabo']],
['Bíceps','Rosca concentrada','Halter','Sentado, apoie o cotovelo na parte interna da coxa.|Flexione o braço levando o halter ao ombro.|Desça devagar até estender o braço.','Faça uma pausa de um segundo no topo.',['Rosca concentrada no cabo']],
['Bíceps','Rosca spider','Barra EZ','Deite de peito no banco inclinado com os braços soltos à frente.|Flexione os cotovelos contraindo o bíceps.|Desça devagar.','A posição elimina o impulso, então reduza a carga.',['Rosca spider com halteres']],
['Bíceps','Rosca inversa','Barra EZ','Segure a barra com pegada pronada.|Flexione os cotovelos mantendo os punhos firmes.|Desça controlando.','Também fortalece o antebraço.',['Rosca inversa no cabo','Rosca de punho','Rosca de punho inversa']],
 
['Tríceps','Tríceps testa com barra EZ','Barra EZ','Deitado, segure a barra EZ acima do peito com os braços estendidos.|Flexione somente os cotovelos levando a barra em direção à testa.|Estenda os braços de volta sem mover os ombros.','Cotovelos apontando para o teto, sem abrir.',['Tríceps testa com halteres','Tríceps testa no cabo','Tríceps testa no banco inclinado']],
['Tríceps','Tríceps pulley com barra','Cabo','Em pé, segure a barra na polia alta com cotovelos colados ao corpo.|Estenda os braços para baixo contraindo o tríceps.|Retorne até 90° de flexão.','Não deixe os cotovelos subirem para frente.',['Tríceps na corda','Tríceps pulley unilateral','Tríceps pulley com pegada supinada','Tríceps pulley com barra V']],
['Tríceps','Tríceps francês com halter','Halter','Sentado, segure um halter com as duas mãos acima da cabeça.|Flexione os cotovelos descendo o halter atrás da cabeça.|Estenda os braços de volta.','Mantenha os cotovelos fechados e apontando para cima.',['Tríceps francês unilateral','Tríceps francês na polia','Tríceps francês com barra EZ']],
['Tríceps','Mergulho no banco','Banco','Apoie as mãos no banco atrás do corpo, pernas à frente.|Flexione os cotovelos descendo o quadril.|Empurre para subir estendendo os braços.','Mantenha o quadril próximo ao banco.',['Mergulho no banco com pés elevados','Mergulho no banco com carga']],
['Tríceps','Tríceps coice com halter','Halter','Incline o tronco com o cotovelo flexionado a 90° e colado ao corpo.|Estenda o braço para trás.|Volte devagar.','Mantenha o braço parado; só o antebraço se move.',['Tríceps coice no cabo']],
['Tríceps','Supino fechado','Barra','Deite no banco e segure a barra com as mãos na largura dos ombros.|Desça a barra até o peito com os cotovelos próximos ao corpo.|Empurre estendendo os braços.','Não feche demais a pegada para poupar os punhos.',['Supino fechado com halteres','Supino fechado no Smith','Mergulho nas paralelas (foco tríceps)','Flexão diamante']],
 
['Perna','Agachamento livre','Barra','Apoie a barra nas costas, pés na largura dos ombros e pontas levemente abertas.|Desça empurrando o quadril para trás e os joelhos na direção dos pés.|Suba empurrando o chão com o corpo inteiro.','Mantenha o tronco firme e os calcanhares no chão.',['Agachamento frontal','Agachamento no Smith','Agachamento com pausa','Agachamento goblet','Agachamento búlgaro','Agachamento sumô','Agachamento hack','Agachamento na máquina','Agachamento no caixote','Agachamento pistol assistido']],
['Perna','Leg press 45°','Máquina','Sente com as costas e o quadril apoiados e os pés na plataforma.|Desça até os joelhos chegarem a cerca de 90°.|Empurre sem travar os joelhos no topo.','Não deixe o quadril desgrudar do banco na descida.',['Leg press horizontal','Leg press unilateral','Leg press com pés altos','Leg press com pés baixos']],
['Perna','Cadeira extensora','Máquina','Ajuste o encosto e o apoio das canelas.|Estenda os joelhos até contrair o quadríceps.|Desça devagar.','Faça uma pausa no topo para sentir a contração.',['Extensora unilateral','Extensora com pausa']],
['Perna','Mesa flexora','Máquina','Deite de bruços com o apoio logo acima dos calcanhares.|Flexione os joelhos trazendo o apoio em direção aos glúteos.|Retorne devagar.','Mantenha o quadril colado ao banco.',['Flexora sentada','Flexora em pé','Flexão nórdica']],
['Perna','Afundo com halteres','Halteres','Em pé, halteres ao lado do corpo.|Dê um passo à frente e desça até os dois joelhos formarem cerca de 90°.|Empurre o chão para voltar.','Passo longo foca glúteo; passo curto foca quadríceps.',['Afundo com barra','Afundo caminhando','Afundo reverso','Passada lateral','Step-up com halteres','Afundo no Smith']],
['Perna','Panturrilha em pé na máquina','Máquina','Posicione os ombros sob o apoio e a ponta dos pés na plataforma.|Suba o máximo possível nas pontas dos pés.|Desça alongando bem a panturrilha.','Amplitude completa e pausa no alto fazem a diferença.',['Panturrilha sentada','Panturrilha no leg press','Panturrilha unilateral','Panturrilha no degrau']],
['Perna','Cadeira adutora','Máquina','Sente com as pernas abertas e apoios na parte interna dos joelhos.|Feche as pernas contraindo a parte interna da coxa.|Abra devagar.','Controle a volta para não perder tensão.',['Adução no cabo']],
 
['Glúteo','Elevação pélvica com barra','Barra','Apoie as costas no banco com a barra sobre o quadril.|Suba o quadril até alinhar tronco e coxas.|Desça sem encostar totalmente o quadril no chão.','Queixo próximo ao peito e costelas baixas evitam arquear a lombar.',['Elevação pélvica na máquina','Elevação pélvica unilateral','Ponte de glúteo','Elevação pélvica com elástico']],
['Glúteo','Coice na polia','Cabo','Com a caneleira presa ao tornozelo, apoie as mãos na máquina.|Estenda a perna para trás contraindo o glúteo.|Retorne devagar.','Não arqueie a lombar para subir mais a perna.',['Coice na máquina','Coice com caneleira','Coice em quatro apoios']],
['Glúteo','Cadeira abdutora','Máquina','Sente com os apoios na parte externa dos joelhos.|Abra as pernas contra a resistência.|Feche devagar.','Incline levemente o tronco à frente para ativar mais o glúteo.',['Abdução no cabo','Abdução com elástico','Abdução lateral deitado']],
 
['Core','Crunch abdominal','Peso corporal','Deite com os joelhos flexionados e as mãos ao lado da cabeça.|Eleve os ombros do chão contraindo o abdômen.|Desça devagar sem relaxar totalmente.','Pense em aproximar as costelas do quadril.',['Crunch na polia','Crunch declinado','Crunch na máquina','Crunch com giro','Bicicleta no ar']],
['Core','Prancha','Peso corporal','Apoie antebraços e pontas dos pés, corpo alinhado.|Contraia abdômen e glúteos.|Mantenha a posição respirando normalmente.','Se a lombar afundar, reduza o tempo.',['Prancha lateral','Prancha com toque no ombro','Prancha com carga','Prancha dinâmica']],
['Core','Elevação de pernas','Peso corporal','Deitado, mantenha a lombar apoiada no chão.|Eleve as pernas até 90°.|Desça devagar sem encostar os pés.','Se a lombar levantar do chão, flexione os joelhos.',['Elevação de pernas na barra','Elevação de joelhos','Elevação de pernas na paralela']],
['Core','Roda abdominal','Roda','De joelhos, segure a roda à frente do corpo.|Role a roda para frente estendendo o corpo, abdômen firme.|Volte contraindo o abdômen.','Comece com amplitude curta e aumente aos poucos.',['Roda abdominal de joelhos']],
['Core','Russian twist','Peso corporal','Sentado com o tronco inclinado para trás e os pés elevados.|Gire o tronco levando as mãos de um lado ao outro.|Mantenha o abdômen contraído.','Gire o tronco inteiro, não só os braços.',['Russian twist com anilha','Lenhador no cabo']],
['Core','Dead bug','Peso corporal','Deite com braços e joelhos a 90° apontando para o teto.|Estenda braço e perna opostos sem tirar a lombar do chão.|Volte e alterne.','Respire expirando ao estender.',['Bird dog']],
['Core','Pallof press','Cabo','Em pé, lateral à polia, segure o cabo no peito.|Estenda os braços à frente resistindo à rotação.|Volte ao peito.','Quanto mais longe da polia, mais difícil.',['Pallof press ajoelhado']],
 
['Hyrox','SkiErg','Máquina','Fique em pé com os braços acima da cabeça segurando as alças.|Puxe as alças para baixo usando dorsais e quadril.|Retorne e repita em ritmo constante.','Use o corpo todo, não só os braços.',['SkiErg intervalado']],
['Hyrox','Sled push','Trenó','Segure o trenó com os braços estendidos e o tronco inclinado.|Empurre com passadas curtas e fortes.|Mantenha o tronco firme durante todo o percurso.','Passos curtos e rápidos rendem mais que passos longos.',['Sled push pesado','Sled push leve rápido']],
['Hyrox','Sled pull','Trenó','Fique de frente para o trenó segurando a corda.|Puxe a corda mão sobre mão, ou dê passos para trás.|Mantenha o quadril baixo e o peito aberto.','Use as pernas para ajudar a puxar.',['Sled pull com corda','Sled pull de costas (reverse drag)']],
['Hyrox','Burpee broad jump','Peso corporal','Faça um burpee completo.|Salte para frente com os dois pés ao se levantar.|Repita até completar a distância.','Salte para frente, não para cima.',['Burpee','Burpee sobre barra']],
['Hyrox','Remo ergômetro','Máquina','Sente com os pés presos e segure a alça.|Empurre com as pernas, incline o tronco e puxe a alça ao abdômen.|Volte na ordem inversa: braços, tronco, pernas.','As pernas fazem a maior parte da força.',['Remo intervalado','Remo 500 m']],
['Hyrox','Farmers carry','Halteres','Segure um peso em cada mão, ombros para trás.|Caminhe a distância com passos firmes e tronco ereto.|Apoie os pesos com controle.','Aperte a pegada o tempo todo.',['Farmers carry unilateral (suitcase)','Farmers carry com trap bar']],
['Hyrox','Afundo com sandbag','Sandbag','Apoie o sandbag nos ombros.|Dê um passo à frente e desça o joelho de trás perto do chão.|Empurre o chão e alterne as pernas.','Mantenha o tronco ereto com o peso firme nos ombros.',['Sandbag over shoulder','Sandbag carry']],
['Hyrox','Wall ball','Bola medicinal','Segure a bola no peito, de frente para a parede.|Agache e suba arremessando a bola ao alvo.|Receba a bola e já desça para a próxima repetição.','Use a extensão das pernas para jogar a bola.',['Wall ball leve','Thruster com halteres']],
['Hyrox','Corrida de 1 km','Corrida','Mantenha postura alta e passos curtos.|Respire em ritmo regular.|Mantenha o ritmo planejado até o fim.','Em prova de Hyrox você corre 1 km entre cada estação.',['Corrida intervalada de 400 m','Corrida contínua','Corrida em esteira inclinada','Tiros de 200 m']],
['Hyrox','Kettlebell swing','Kettlebell','Pés na largura dos ombros, kettlebell à frente.|Empurre o quadril para trás e lance a kettlebell à altura do peito.|Estenda o quadril com força e deixe o peso balançar de volta.','O movimento vem do quadril, não dos braços.',['Swing russo','Swing americano','Turkish get-up']],
['Hyrox','Assault bike','Bicicleta','Sente-se e segure as alças.|Pedale empurrando e puxando as alças ao mesmo tempo.|Controle o ritmo conforme o intervalo planejado.','Comece moderado, pois a resistência sobe com a velocidade.',['Bike intervalada']],
['Hyrox','Battle rope ondas alternadas','Corda naval','Em semiagachamento, segure uma ponta em cada mão.|Alterne os braços criando ondas.|Mantenha o ritmo.','Mantenha o core ativo e o quadril baixo.',['Battle rope slams']],
['Hyrox','Salto no caixote','Caixote','Fique de frente para o caixote.|Salte com os dois pés caindo suavemente sobre ele.|Desça com controle e repita.','Desça andando para poupar os tendões.',['Jump squat']]
];
const EXERCISES=[];
function guessEquip(n,d){const x=n.toLowerCase();
  if(/halter/.test(x))return'Halteres';if(/cabo|polia|corda|pulley/.test(x))return'Cabo';if(/máquina|peck|extensora|flexora/.test(x))return'Máquina';
  if(/smith/.test(x))return'Smith';if(/barra ez/.test(x))return'Barra EZ';if(/barra/.test(x)&&!/fixa/.test(x))return'Barra';if(/elástico/.test(x))return'Elástico';
  if(/carga|assistid/.test(x))return d;return d}
RAW.forEach(([g,name,equip,steps,tip,vars])=>{
  const base={id:EXERCISES.length,name,group:g,equip,steps:steps.split('|'),tip,video:'',variantOf:null};
  EXERCISES.push(base);
  vars.forEach(n=>EXERCISES.push({id:EXERCISES.length,name:n,group:g,equip:guessEquip(n,equip),steps:base.steps,tip,video:'',variantOf:name}));
});
const BY_NAME=new Map(EXERCISES.map(e=>[e.name,e]));
 
/* ================= MODELOS RECOMENDADOS ================= */
const STYLES=[
 {k:'Peito',d:'Peitoral completo'},{k:'Costas',d:'Dorsais e trapézio'},{k:'Ombro',d:'Deltoides em 3 cabeças'},
 {k:'Bíceps',d:'Braço anterior'},{k:'Tríceps',d:'Braço posterior'},
 {k:'Low Volume',d:'Poucas séries, muita carga'},{k:'High Volume',d:'Muitas séries, mais trabalho'},{k:'Hyrox',d:'Força e condicionamento'}
];
const TPL={
 'Peito':[['Supino reto com barra',4,'8'],['Supino inclinado com halteres',3,'10'],['Crucifixo na máquina (peck deck)',3,'12'],['Crossover na polia alta',3,'15'],['Flexão de braço',2,'Falha']],
 'Costas':[['Barra fixa',4,'8'],['Remada curvada com barra',4,'8'],['Puxada frontal',3,'10'],['Remada baixa no cabo',3,'12'],['Face pull',3,'15']],
 'Ombro':[['Desenvolvimento militar com barra',4,'8'],['Elevação lateral com halteres',4,'12'],['Elevação frontal com halteres',3,'12'],['Crucifixo inverso na máquina',3,'15'],['Encolhimento com halteres',3,'12']],
 'Bíceps':[['Rosca direta com barra',4,'10'],['Rosca alternada com halteres',3,'10'],['Rosca martelo com halteres',3,'12'],['Rosca Scott',3,'12'],['Rosca concentrada',2,'12']],
 'Tríceps':[['Tríceps testa com barra EZ',4,'10'],['Tríceps pulley com barra',4,'12'],['Tríceps francês com halter',3,'12'],['Mergulho no banco',3,'12'],['Tríceps coice com halter',3,'15']],
 'Perna':[['Agachamento livre',4,'8'],['Leg press 45°',4,'10'],['Cadeira extensora',3,'12'],['Mesa flexora',3,'12'],['Panturrilha em pé na máquina',4,'15']],
 'Glúteo':[['Elevação pélvica com barra',4,'10'],['Agachamento búlgaro',3,'10'],['Coice na polia',3,'12'],['Cadeira abdutora',3,'15']],
 'Core':[['Prancha',3,'45 s'],['Elevação de pernas',3,'12'],['Crunch abdominal',3,'15'],['Pallof press',3,'12'],['Roda abdominal',3,'10']],
 'Hyrox':[['SkiErg',1,'1000 m'],['Sled push',1,'50 m'],['Sled pull',1,'50 m'],['Burpee broad jump',1,'80 m'],['Remo ergômetro',1,'1000 m'],['Farmers carry',1,'200 m'],['Afundo com sandbag',1,'100 m'],['Wall ball',1,'100 reps']],
 'Low Volume':[['Agachamento livre',2,'6'],['Supino reto com barra',2,'6'],['Remada curvada com barra',2,'6'],['Desenvolvimento militar com barra',1,'8'],['Levantamento terra',1,'5']],
 'High Volume':[['Supino inclinado com halteres',5,'10'],['Remada T-bar (cavalinho)',5,'10'],['Agachamento livre',5,'10'],['Desenvolvimento com halteres',4,'12'],['Rosca direta com barra EZ',4,'12'],['Tríceps na corda',4,'12']]
};
const TPL_NOTE={
 'Peito':'Base de empurrar com foco no peitoral.','Costas':'Puxadas e remadas para largura e espessura.','Ombro':'As três cabeças do deltoide.',
 'Bíceps':'Volume direto para o braço anterior.','Tríceps':'Cerca de dois terços do volume do braço.','Perna':'Quadríceps, posteriores e panturrilha.',
 'Glúteo':'Ênfase em glúteo e estabilidade do quadril.','Core':'Abdômen e estabilidade do tronco.','Hyrox':'As 8 estações da prova, em ordem.',
 'Low Volume':'1 a 2 séries pesadas, perto da falha, com descanso longo.','High Volume':'Mais séries por exercício, descanso moderado.'
};
const COMBO={'Peito':['Tríceps','Ombro'],'Costas':['Bíceps'],'Ombro':['Tríceps'],'Bíceps':['Costas'],'Tríceps':['Peito'],'Low Volume':['Core'],'High Volume':['Core'],'Hyrox':['Perna']};
const QUICK_GROUPS=['Peito','Costas','Ombro','Bíceps','Tríceps','Perna','Glúteo','Core','Hyrox'];
 
/* ================= ESTADO ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
let counts=store.get('tr_counts',{});
let plan=store.get('tr_plan',null)||{days:[{id:uid(),name:'Dia A',items:[]}]};
plan.active=plan.active&&plan.days.some(d=>d.id===plan.active)?plan.active:plan.days[0].id;
let logs=store.get('tr_logs',{});
let selected=new Set(store.get('tr_sel',[]));
const saveAll=()=>{store.set('tr_plan',plan);store.set('tr_logs',logs);store.set('tr_counts',counts);store.set('tr_sel',[...selected])};
const activeDay=()=>plan.days.find(d=>d.id===plan.active);
const fmt=n=>String(Math.round(n*100)/100).replace('.',',');
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isNaN(n)?null:n};
const ddmm=t=>{const d=new Date(t);return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')};
const ico={
  info:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  plus:'<svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  x:'<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  up:'<svg class="i" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>',
  down:'<svg class="i" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
  check:'<svg class="i" viewBox="0 0 24 24" style="stroke-width:3"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  trash:'<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  play:'<svg class="i" viewBox="0 0 24 24" style="width:22px;height:22px"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>'
};
 
/* ================= EFEITOS ================= */
function burst(x,y,n=10){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  for(let i=0;i<n;i++){const s=document.createElement('i');s.className='spark';const a=Math.PI*2*i/n+Math.random()*.5,r=30+Math.random()*34;
    s.style.left=x-3+'px';s.style.top=y-3+'px';s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+'px');
    document.body.appendChild(s);setTimeout(()=>s.remove(),750)}
}
let toastT;function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}
document.addEventListener('pointerdown',e=>{
  const el=e.target.closest('.rp,.btn,.style,.gbtn,.day,.ib,.tab,.seg button');if(!el)return;
  if(getComputedStyle(el).position==='static')el.style.position='relative';
  el.style.overflow='hidden';
  const r=el.getBoundingClientRect(),d=Math.max(r.width,r.height)*2;
  const s=document.createElement('span');s.className='ripple';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
  el.appendChild(s);setTimeout(()=>s.remove(),650);
},{passive:true});
 
/* ================= INTRO ================= */
(function intro(){
  const title=$('#title');let i=0;
  ['MONTE','SEU','TREINO'].forEach(w=>{const d=document.createElement('span');d.className='w';[...w].forEach(ch=>{const s=document.createElement('span');s.className='l';s.style.setProperty('--i',i++);s.textContent=ch;d.appendChild(s)});title.appendChild(d)});
  const slide=$('#slide'),knob=$('#knob'),fill=$('#sfill'),label=$('#slabel');
  let drag=false,startX=0,pos=0,max=0;
  const set=p=>{pos=p;knob.style.transform=`translateX(${p}px)`;fill.style.width=(p+68)+'px';knob.firstElementChild.style.transform='rotate('+(p*1.8)+'deg)';label.style.opacity=Math.max(0,1-p/(max*.5||1));knob.setAttribute('aria-valuenow',Math.round(p/(max||1)*100))};
  const measure=()=>{max=slide.clientWidth-knob.offsetWidth-8};
  function done(){
    measure();slide.classList.remove('drag');slide.classList.add('done');set(max);
    const r=knob.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,16);
    setTimeout(()=>{$('#intro').classList.add('leave');setTimeout(()=>{location.hash='#criar'},350)},420);
  }
  knob.addEventListener('pointerdown',e=>{measure();drag=true;startX=e.clientX-pos;knob.setPointerCapture(e.pointerId);slide.classList.add('drag')});
  knob.addEventListener('pointermove',e=>{if(!drag)return;set(Math.min(max,Math.max(0,e.clientX-startX)))});
  const end=()=>{if(!drag)return;drag=false;slide.classList.remove('drag');if(pos>=max*.88)done();else set(0)};
  knob.addEventListener('pointerup',end);knob.addEventListener('pointercancel',end);
  knob.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();done()}});
  window.addEventListener('resize',()=>{if(slide.classList.contains('done')){measure();set(max)}});
  window.resetIntro=()=>{drag=false;slide.classList.remove('done','drag');measure();set(0)};
})();
 
/* ================= FUNDO COM EFEITO DE ÁGUA (WebGL) ================= */
(function water(){
  const intro=$('#intro'),cv=$('#water');
  const gl=cv.getContext('webgl',{antialias:false,alpha:false});
  const fail=()=>{cv.hidden=true;intro.classList.add('nogl')};
  if(!gl){fail();return}
  const vs='attribute vec2 a;varying vec2 uv;void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
  const fs=`precision mediump float;varying vec2 uv;uniform sampler2D t;uniform vec2 res;uniform vec2 img;uniform float time;uniform vec4 rp[8];
  void main(){
    float sa=res.x/res.y,ia=img.x/img.y;vec2 s=vec2(1.);if(sa>ia)s.y=ia/sa;else s.x=sa/ia;
    vec2 p=uv,d=vec2(0.);
    d+=.0032*vec2(sin(p.y*18.+time*.9)+.5*sin(p.y*41.-time*1.3),cos(p.x*22.+time*.8)+.5*cos(p.x*47.-time*1.1));
    for(int i=0;i<8;i++){vec4 r=rp[i];if(r.w>0.){vec2 q=p-r.xy;q.x*=sa;float dist=length(q);float age=time-r.z;float front=age*.32;
      float w=exp(-pow((dist-front)*12.,2.));float amp=r.w*exp(-age*1.1)*sin((dist-front)*70.)*w;d+=q/(dist+.0001)*amp*.03*vec2(1./sa,1.);}}
    vec2 tuv=(p+d-.5)*s+.5;
    vec3 c=texture2D(t,tuv).rgb;
    gl_FragColor=vec4(c+vec3(.05,.04,.09)*smoothstep(.0,.5,abs(d.x+d.y)*30.),1.);
  }`;
  const sh=(type,src)=>{const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){fail();return}
  gl.useProgram(pr);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(pr,n);const uRes=U('res'),uImg=U('img'),uTime=U('time'),uRp=U('rp');
  const tex=gl.createTexture();let ready=false;
  const im=new Image();
  im.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
    [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(([k,v])=>gl.texParameteri(gl.TEXTURE_2D,k,v));
    gl.uniform2f(uImg,im.naturalWidth,im.naturalHeight);ready=true;draw()};
  im.onerror=fail;im.src='fundo.jpg';
  const rip=new Float32Array(32);let ri=0;const t0=performance.now();const now=()=>(performance.now()-t0)/1000;
  function addRipple(x,y,k){const r=cv.getBoundingClientRect();if(!r.width)return;rip.set([(x-r.left)/r.width,1-(y-r.top)/r.height,now(),k],ri*4);ri=(ri+1)%8}
  function size(){const dpr=Math.min(devicePixelRatio||1,1.5),w=Math.max(2,Math.round(cv.clientWidth*dpr)),h=Math.max(2,Math.round(cv.clientHeight*dpr));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}}
  function draw(){
    if(!ready)return;size();const t=now();
    for(let i=0;i<8;i++)if(t-rip[i*4+2]>5)rip[i*4+3]=0;
    gl.uniform2f(uRes,cv.width,cv.height);gl.uniform1f(uTime,t);gl.uniform4fv(uRp,rip);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let lastMove=0,auto=0;
  intro.addEventListener('pointerdown',e=>{addRipple(e.clientX,e.clientY,1);if(still)draw()});
  intro.addEventListener('pointermove',e=>{const n=performance.now();if(n-lastMove>140){lastMove=n;addRipple(e.clientX,e.clientY,.45)}});
  function loop(){
    if(!intro.hidden&&!document.hidden){
      const t=now();if(t-auto>3.2){auto=t;const r=cv.getBoundingClientRect();addRipple(r.left+r.width*(.15+Math.random()*.7),r.top+r.height*(.2+Math.random()*.6),.35)}
      draw()}
    if(!still)requestAnimationFrame(loop)}
  if(!still)requestAnimationFrame(loop);
  window.addEventListener('resize',()=>{if(still)draw()});
})();
 
/* ================= ROTAS ================= */
const ROUTES=['criar','treino','progressao','treinador','exercicios'];
function route(){
  const h=location.hash.slice(1);
  const intro=$('#intro'),app=$('#app');
  if(!ROUTES.includes(h)){if(intro.hidden&&window.resetIntro)window.resetIntro();intro.hidden=false;intro.classList.remove('leave');app.hidden=true;return}
  intro.hidden=true;app.hidden=false;
  ROUTES.forEach(r=>{const v=$('#v-'+r);const on=r===h;if(on&&v.hidden){v.hidden=false;v.style.animation='none';v.offsetWidth;v.style.animation=''}else if(!on)v.hidden=true});
  $$('.tab').forEach(t=>{if(t.dataset.tab===h)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')});
  window.scrollTo({top:0});
  ({criar:renderCriar,treino:renderTreino,progressao:renderProg,treinador:renderCoach,exercicios:renderExPage})[h]();
}
window.addEventListener('hashchange',route);
 
/* ================= BIBLIOTECA ================= */
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const libStates={};
function libHTML(key,addable){
  const st=libStates[key]||(libStates[key]={q:'',g:'Todos',lim:60});
  return `<div class="lib-ctl">
    <input class="inp" id="q-${key}" type="search" placeholder="Buscar exercício (ex.: supino, agachamento)" value="${esc(st.q)}" data-lib="${key}" data-act-in="libq" autocomplete="off">
    <div class="lib-g" role="group" aria-label="Filtrar por grupo">${['Todos',...GROUPS].map(g=>`<button class="gbtn" data-act="libg" data-lib="${key}" data-g="${g}" aria-pressed="${st.g===g}">${g}</button>`).join('')}</div>
  </div><div class="count num" id="cnt-${key}"></div><div class="lib-list" id="list-${key}" data-add="${addable?1:0}"></div>`;
}
function libList(key){
  const st=libStates[key],box=$('#list-'+key);if(!box)return;
  const addable=box.dataset.add==='1';
  const q=norm(st.q.trim());
  const all=EXERCISES.filter(e=>(st.g==='Todos'||e.group===st.g)&&(!q||norm(e.name+' '+e.equip+' '+e.group).includes(q)));
  const shown=all.slice(0,st.lim);
  $('#cnt-'+key).textContent=`${all.length} exercício${all.length===1?'':'s'}`;
  box.innerHTML=shown.map(e=>`<div class="lrow"><div class="t"><button data-act="info" data-ex="${e.id}">${esc(e.name)}</button><div class="m">${e.group} · ${esc(e.equip)}</div></div>
    <button class="ib" data-act="info" data-ex="${e.id}" aria-label="Como fazer ${esc(e.name)}">${ico.info}</button>
    ${addable?`<button class="ib add" data-act="add" data-ex="${e.id}" aria-label="Adicionar ${esc(e.name)} ao dia">${ico.plus}</button>`:''}</div>`).join('')
    +(all.length>shown.length?`<button class="btn" style="grid-column:1/-1" data-act="libmore" data-lib="${key}">Mostrar mais (${all.length-shown.length})</button>`:'')
    +(!all.length?`<div class="empty" style="grid-column:1/-1">Nenhum exercício encontrado. Tente outro termo ou grupo.</div>`:'');
}
function renderExPage(){
  const v=$('#v-exercicios');
  v.innerHTML=`<h1 class="h">Biblioteca de <em>exercícios</em></h1><p class="sub">Toque em um exercício para ver como se faz. Os espaços de vídeo estão prontos para receber os vídeos depois.</p><div class="sec">${libHTML('page',false)}</div>`;
  libList('page');
}
function openLib(){
  const m=$('#modals');
  m.insertAdjacentHTML('beforeend',`<div class="ov" id="ov-lib" data-act="closeov"><div class="pnl" role="dialog" aria-modal="true" aria-label="Adicionar exercício">
    <div class="pnl-h"><h2>Adicionar ao ${esc(activeDay().name)}</h2><button class="ib" data-act="close" data-t="lib" aria-label="Fechar">${ico.x}</button></div>${libHTML('modal',true)}</div></div>`);
  libList('modal');setTimeout(()=>$('#q-modal')&&$('#q-modal').focus({preventScroll:true}),50);
}
function openDetail(id){
  const e=EXERCISES[id];
  $('#ov-detail')?.remove();
  $('#modals').insertAdjacentHTML('beforeend',`<div class="ov top2" id="ov-detail" data-act="closeov"><div class="pnl" role="dialog" aria-modal="true" aria-label="${esc(e.name)}">
    <div class="pnl-h"><h2>${esc(e.name)}</h2><button class="ib" data-act="close" data-t="detail" aria-label="Fechar">${ico.x}</button></div>
    <!-- VÍDEO: preencha o campo "video" do exercício (URL de um .mp4 ou .webm) para exibir aqui -->
    <div class="video" data-video-slot="${e.id}">${e.video?`<video controls playsinline src="${esc(e.video)}"></video>`:`<div class="ph"><span class="p">${ico.play}</span>Vídeo em breve</div>`}</div>
    <div class="tags"><span class="pill">${e.group}</span><span class="pill">${esc(e.equip)}</span>${e.variantOf?`<span class="pill">Variação de ${esc(e.variantOf)}</span>`:''}</div>
    <p class="hint" style="margin-top:6px">Músculos: ${esc(GROUP_INFO[e.group])}</p>
    <h3 class="disp" style="font-size:22px;margin-top:18px">Como fazer</h3>
    <ol class="steps">${e.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
    ${e.variantOf?`<p class="hint" style="margin-top:12px">Mesma mecânica de ${esc(e.variantOf)}, adaptada ao equipamento ou ângulo indicado no nome.</p>`:''}
    <div class="tipbox"><b>Dica:</b> ${esc(e.tip)}</div>
    <div class="bar"><button class="btn pri" data-act="add" data-ex="${e.id}">${ico.plus} Adicionar ao ${esc(activeDay().name)}</button></div></div></div>`);
}
function closeTop(){const d=$('#ov-detail');if(d){d.remove();return}const l=$('#ov-lib');if(l)l.remove()}
 
/* ================= CRIAR ================= */
function topStyles(){return Object.entries(counts).filter(([k,v])=>v>0&&STYLES.some(s=>s.k===k)).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function renderCriar(){
  $('#v-criar').innerHTML=`<h1 class="h">Qual treino <em>hoje?</em></h1>
  <p class="sub">Escolha um ou mais estilos. As recomendações mudam conforme suas escolhas e o que você mais usa.</p>
  <div class="sec"><div class="styles" id="styles"></div></div>
  <div class="sec" id="recsec"></div>
  <div class="sec"><div class="sec-h"><h2>Seu plano</h2><span class="hint">Misture grupos no mesmo dia: adicione perna no dia de peito, por exemplo.</span></div><div id="planner"></div></div>`;
  renderStyles();renderRecs();renderPlanner();
}
function renderStyles(){
  const top=topStyles()[0];
  $('#styles').innerHTML=STYLES.map(s=>{const c=counts[s.k]||0;
    return `<button class="style" data-act="style" data-style="${s.k}" aria-pressed="${selected.has(s.k)}">
      ${top===s.k&&c>1?'<span class="top-badge">Seu favorito</span>':''}
      <span class="tick">${ico.check}</span><span class="n">${s.k}</span><span class="d">${s.d}</span>
      <span class="c num">${c?`Escolhido ${c}×`:''}</span></button>`}).join('');
}
function tplRows(style,limit){
  return TPL[style].slice(0,limit||99).map(([n,s,r])=>{const e=BY_NAME.get(n);if(!e)return'';
    return `<div class="ex-row"><div class="t"><button data-act="info" data-ex="${e.id}">${esc(e.name)}</button><div class="m num">${s} × ${esc(r)} · ${esc(e.equip)}</div></div>
    <button class="ib" data-act="info" data-ex="${e.id}" aria-label="Como fazer">${ico.info}</button>
    <button class="ib add" data-act="add" data-ex="${e.id}" data-sets="${s}" data-reps="${esc(r)}" aria-label="Adicionar ${esc(e.name)}">${ico.plus}</button></div>`}).join('');
}
function renderRecs(){
  const box=$('#recsec');if(!box)return;
  let list=[...selected];
  const fav=topStyles();
  let head='Recomendado para você',note='';
  if(!list.length){
    if(fav.length){list=fav.slice(0,2);note=`Com base no que você mais escolhe (${fav.slice(0,2).join(' e ')}).`}
    else{box.innerHTML=`<div class="sec-h"><h2>Recomendado para você</h2></div><div class="empty">Selecione um ou mais estilos acima para ver treinos sugeridos.</div>`;return}
  }
  // combo sugerido
  let combo='';
  const first=list.find(s=>COMBO[s]);
  if(first){const c=COMBO[first].find(x=>!list.includes(x));
    if(c)combo=`<div class="suggest"><p><b>Combo sugerido:</b> ${first} + ${c}. Os dois grupos se complementam e dividem bem a recuperação.</p><button class="btn pri sm" data-act="combo" data-a="${first}" data-b="${c}">Criar dia ${first} + ${c}</button></div>`}
  box.innerHTML=`<div class="sec-h"><h2>${head}</h2><span class="hint">${note||'Toque no + para adicionar um exercício, ou adicione o treino completo ao dia ativo.'}</span></div>${combo}
  <div class="recs">${list.map(s=>`<div class="card rec"><h3>${s}</h3><p class="note">${TPL_NOTE[s]||''}</p>${tplRows(s)}
    <div class="bar" style="margin-top:12px"><button class="btn pri sm" data-act="addtpl" data-style="${s}">${ico.plus} Adicionar tudo ao ${esc(activeDay().name)}</button></div></div>`).join('')}</div>`;
}
function renderPlanner(){
  const box=$('#planner');if(!box)return;
  const d=activeDay();
  box.innerHTML=`<div class="days" role="group" aria-label="Dias de treino">${plan.days.map(x=>`<button class="day" data-act="day" data-id="${x.id}" aria-pressed="${x.id===plan.active}">${esc(x.name)}</button>`).join('')}<button class="day new" data-act="dayadd">+ Novo dia</button></div>
  <div class="dayhead"><input class="dayname" id="dayname" value="${esc(d.name)}" maxlength="28" aria-label="Nome do dia"><button class="btn sm ghost" data-act="daydel" ${plan.days.length<2?'disabled style="opacity:.4"':''}>${ico.trash} Excluir dia</button></div>
  <div class="combo" style="margin-bottom:14px"><span class="hint">Adicionar grupo ao dia:</span>${QUICK_GROUPS.map(g=>`<button class="gbtn" data-act="quick" data-g="${g}">+ ${g}</button>`).join('')}</div>
  ${d.items.length?`<ul class="plist">${d.items.map((it,i)=>{const e=EXERCISES[it.ex];return `<li class="pi" data-item="${it.id}"><div class="t"><button data-act="info" data-ex="${e.id}">${esc(e.name)}</button><div class="m">${e.group} · ${esc(e.equip)}</div></div>
    <div class="ctl"><div class="step num"><button data-act="setsdec" data-item="${it.id}" aria-label="Menos séries">−</button><span>${it.sets}</span><button data-act="setsinc" data-item="${it.id}" aria-label="Mais séries">+</button></div><span class="sep">×</span>
    <input class="rin" value="${esc(it.reps)}" data-f="plreps" data-item="${it.id}" aria-label="Repetições" maxlength="10">
    <button class="ib" data-act="mvup" data-item="${it.id}" aria-label="Subir" ${i===0?'disabled':''}>${ico.up}</button>
    <button class="ib" data-act="mvdn" data-item="${it.id}" aria-label="Descer" ${i===d.items.length-1?'disabled':''}>${ico.down}</button>
    <button class="ib" data-act="rm" data-item="${it.id}" aria-label="Remover">${ico.x}</button></div></li>`}).join('')}</ul>`
  :`<div class="empty">Este dia ainda está vazio. Escolha um estilo acima, use um dos botões de grupo ou abra a biblioteca.</div>`}
  <div class="bar"><button class="btn" data-act="openlib">${ico.plus} Buscar na biblioteca</button>${d.items.length?`<a class="btn pri" href="#treino" style="text-decoration:none">Ir para o treino →</a>`:''}</div>`;
}
function addToDay(exId,sets,reps,silent){
  const d=activeDay();const e=EXERCISES[exId];
  d.items.push({id:uid(),ex:exId,sets:sets||3,reps:reps||'10',rows:Array.from({length:sets||3},()=>({kg:'',reps:'',done:false}))});
  saveAll();return e;
}
function afterPlanChange(){renderPlanner();if($('#recsec'))renderRecs()}
 
/* ================= TREINO ================= */
function lastLog(exId){const a=logs[exId];if(!a||!a.length)return null;const s=a[a.length-1];let best=null;s.sets.forEach(x=>{if(!best||x.kg>=best.kg)best=x});return {t:s.t,best}}
function renderTreino(){
  const v=$('#v-treino'),d=activeDay();
  v.innerHTML=`<h1 class="h">Meu <em>treino</em></h1><p class="sub">Marque cada série feita, anote a carga e salve. O gráfico de progressão usa esses registros.</p>
  <div class="sec"><div class="days" role="group">${plan.days.map(x=>`<button class="day" data-act="day" data-id="${x.id}" data-re="treino" aria-pressed="${x.id===plan.active}">${esc(x.name)}</button>`).join('')}</div>
  ${d.items.length?`<div class="wk">${d.items.map(it=>{const e=EXERCISES[it.ex],l=lastLog(e.id);
    return `<div class="wcard" data-item="${it.id}"><div class="whead"><div><h3>${esc(e.name)}</h3><div class="hint">${e.group} · ${esc(e.equip)} · meta ${it.sets} × ${esc(it.reps)}</div>
      ${l?`<div class="last num">Última vez: ${fmt(l.best.kg)} kg × ${esc(l.best.reps)} (${ddmm(l.t)})</div>`:''}</div>
      <button class="ib" data-act="info" data-ex="${e.id}" aria-label="Como fazer">${ico.info}</button></div>
      <div class="srow head"><span>#</span><span>Carga (kg)</span><span>Reps</span><span></span></div>
      ${it.rows.map((r,i)=>`<div class="srow"><span class="sn num">${i+1}</span>
        <input inputmode="decimal" data-f="kg" data-item="${it.id}" data-row="${i}" placeholder="${l?fmt(l.best.kg):'0'}" value="${esc(r.kg)}" aria-label="Carga da série ${i+1}">
        <input inputmode="text" data-f="reps" data-item="${it.id}" data-row="${i}" placeholder="${esc(it.reps)}" value="${esc(r.reps)}" aria-label="Repetições da série ${i+1}">
        <button class="ck" data-act="done" data-item="${it.id}" data-row="${i}" aria-pressed="${r.done}" aria-label="Série ${i+1} feita">${ico.check}</button></div>`).join('')}
      <div class="wfoot"><button class="btn sm" data-act="addset" data-item="${it.id}">${ico.plus} Série</button><button class="btn sm ghost" data-act="rmset" data-item="${it.id}" ${it.rows.length<2?'disabled':''}>Remover série</button></div></div>`}).join('')}</div>
    <div class="bar"><button class="btn pri" data-act="saveday">${ico.check} Salvar treino de hoje</button><a class="btn" href="#criar" style="text-decoration:none">Editar plano</a></div>`
  :`<div class="empty">Seu ${esc(d.name)} está vazio.<div class="bar" style="justify-content:center"><a class="btn pri" href="#criar" style="text-decoration:none">Montar treino</a></div></div>`}</div>`;
}
function saveDay(){
  const d=activeDay();let n=0;const now=new Date().toISOString();
  d.items.forEach(it=>{
    const sets=it.rows.filter(r=>r.done).map(r=>({kg:num(r.kg)??0,reps:r.reps!==''?r.reps:it.reps}));
    if(sets.length){(logs[it.ex]=logs[it.ex]||[]).push({t:now,sets});n++;it.rows.forEach(r=>r.done=false)}
  });
  saveAll();
  if(!n){toast('Marque ao menos uma série como feita.');return}
  toast(`Treino salvo: ${n} exercício${n>1?'s':''}`);
  const b=$('[data-act=saveday]');if(b){const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,18)}
  setTimeout(renderTreino,50);
}
 
/* ================= PROGRESSÃO ================= */
let prog={ex:null,metric:'kg'};
const METRICS={kg:{label:'Carga máxima',unit:'kg'},vol:{label:'Volume',unit:'kg·reps'},reps:{label:'Reps máximas',unit:'reps'}};
function sampleLogs(){
  const loads=[40,42.5,45,45,47.5,50,50,52.5];const out=[];
  loads.forEach((kg,i)=>{const t=new Date(Date.now()-(loads.length-1-i)*7*864e5).toISOString();
    out.push({t,sets:[{kg,reps:'8'},{kg,reps:'8'},{kg:i%2?kg:kg-2.5,reps:i%2?'7':'8'}]})});
  return out;
}
function series(sessions,metric){
  return sessions.map(s=>{let v=null;
    if(metric==='kg')v=Math.max(...s.sets.map(x=>x.kg));
    else if(metric==='vol')v=s.sets.reduce((a,x)=>a+x.kg*(num(x.reps)||0),0);
    else v=Math.max(...s.sets.map(x=>num(x.reps)||0));
    return {t:s.t,v,sets:s.sets}}).filter(p=>isFinite(p.v));
}
function renderProg(){
  const v=$('#v-progressao');
  const logged=Object.keys(logs).filter(k=>logs[k]&&logs[k].length).map(Number);
  const sample=!logged.length;
  if(prog.ex===null||(!sample&&!logged.includes(prog.ex)))prog.ex=sample?BY_NAME.get('Supino reto com barra').id:logged[0];
  v.innerHTML=`<h1 class="h"><em>Progressão</em> de cargas</h1><p class="sub">Acompanhe como a carga, o volume e as repetições evoluem a cada treino salvo.</p>
  <div class="sec pgrid"><div class="card">
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;justify-content:space-between">
      <div class="field" style="flex:1;min-width:200px"><label for="pex">Exercício</label>
      <select class="inp" id="pex">${(sample?[prog.ex]:logged).map(id=>`<option value="${id}" ${id===prog.ex?'selected':''}>${esc(EXERCISES[id].name)}</option>`).join('')}</select></div>
      <div class="seg" role="group" aria-label="Métrica">${Object.entries(METRICS).map(([k,m])=>`<button data-act="metric" data-m="${k}" aria-pressed="${prog.metric===k}">${m.label}</button>`).join('')}</div></div>
    ${sample?'<p class="hint" style="margin-top:12px"><span class="example" style="margin:0 8px 0 0">Exemplo</span>Seus dados aparecem aqui depois do primeiro treino salvo.</p>':''}
    <div class="chartbox" id="chart"></div><div class="stats" id="stats"></div></div>
  <div style="display:grid;gap:14px;align-content:start">
    <div class="card"><h3>Anotar carga</h3><p class="note">Registre uma série sem precisar abrir o treino.</p>
      <div class="field"><label for="qex">Exercício</label><input class="inp" id="qex" list="exlist" placeholder="Digite para buscar" autocomplete="off"></div>
      <datalist id="exlist">${EXERCISES.map(e=>`<option value="${esc(e.name)}"></option>`).join('')}</datalist>
      <div class="qrow"><div class="field"><label for="qkg">Carga (kg)</label><input class="inp" id="qkg" inputmode="decimal" placeholder="50"></div><div class="field"><label for="qreps">Reps</label><input class="inp" id="qreps" inputmode="numeric" placeholder="10"></div></div>
      <div class="bar"><button class="btn pri" data-act="quicklog">${ico.plus} Anotar</button></div></div>
    <div class="card"><h3>Histórico</h3><ul class="hist" id="hist"></ul></div></div></div>`;
  drawProg(true);
}
function drawProg(animate){
  const sample=!Object.keys(logs).some(k=>logs[k]&&logs[k].length);
  const sessions=sample?sampleLogs():(logs[prog.ex]||[]);
  const pts=series(sessions,prog.metric),m=METRICS[prog.metric];
  const box=$('#chart');if(!box)return;
  if(!pts.length){box.innerHTML='<div class="empty">Sem dados para esta métrica.</div>';$('#stats').innerHTML='';return}
  drawChart(box,pts,m.unit,animate);
  const first=pts[0].v,last=pts[pts.length-1].v,best=Math.max(...pts.map(p=>p.v)),pct=first?((last-first)/first*100):0;
  $('#stats').innerHTML=`<div class="stat"><div class="k">Atual</div><div class="v num">${fmt(last)}</div></div><div class="stat"><div class="k">Melhor</div><div class="v num">${fmt(best)}</div></div>
    <div class="stat"><div class="k">Evolução</div><div class="v num ${pct>0?'up':''}">${pct>0?'+':''}${fmt(pct)}%</div></div><div class="stat"><div class="k">Sessões</div><div class="v num">${pts.length}</div></div>`;
  $('#hist').innerHTML=[...sessions].reverse().slice(0,8).map(s=>`<li><span class="num">${ddmm(s.t)}</span><span class="num">${s.sets.map(x=>`${fmt(x.kg)}×${esc(x.reps)}`).join(', ')}</span></li>`).join('');
}
function niceStep(r){const p=Math.pow(10,Math.floor(Math.log10(r))),f=r/p;return (f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}
function drawChart(box,pts,unit,animate){
  const W=Math.max(280,box.clientWidth),H=W<520?250:320,m={l:46,r:22,t:26,b:34},iw=W-m.l-m.r,ih=H-m.t-m.b;
  let lo=Math.min(...pts.map(p=>p.v)),hi=Math.max(...pts.map(p=>p.v));
  if(lo===hi){lo=Math.max(0,lo-2);hi=hi+2}
  const step=niceStep((hi-lo)/4),y0=Math.floor(lo/step)*step,y1=Math.ceil(hi/step)*step;
  const X=i=>m.l+(pts.length===1?iw/2:i*iw/(pts.length-1)),Y=v=>m.t+ih-(v-y0)/(y1-y0)*ih;
  let ticks='';for(let v=y0;v<=y1+1e-9;v+=step){ticks+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#292335" stroke-width="1"/><text x="${m.l-8}" y="${Y(v)+4}" text-anchor="end" fill="#9a92ad" font-size="11" font-family="Inter">${fmt(v)}</text>`}
  const every=Math.max(1,Math.ceil(pts.length/Math.floor(iw/58)));
  let xl='';pts.forEach((p,i)=>{if(i%every===0||i===pts.length-1)xl+=`<text x="${X(i)}" y="${H-10}" text-anchor="middle" fill="#9a92ad" font-size="11" font-family="Inter">${ddmm(p.t)}</text>`});
  const line=pts.map((p,i)=>`${i?'L':'M'}${X(i).toFixed(1)} ${Y(p.v).toFixed(1)}`).join(' ');
  const area=`${line} L${X(pts.length-1).toFixed(1)} ${m.t+ih} L${X(0).toFixed(1)} ${m.t+ih} Z`;
  const L=pts.length-1;
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de progressão: ${pts.length} sessões, de ${fmt(pts[0].v)} a ${fmt(pts[L].v)} ${unit}">
    <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c3aed" stop-opacity=".45"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></linearGradient></defs>
    ${ticks}${xl}
    <path d="${area}" fill="url(#ag)" ${animate?'style="animation:fade .9s ease .5s both"':''}/>
    <path d="${line}" fill="none" stroke="#a78bfa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" pathLength="1" ${animate?'stroke-dasharray="1" stroke-dashoffset="1" style="animation:draw 1.1s ease forwards"':''}/>
    ${pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.v)}" r="${i===L?0:3.5}" fill="#13111b" stroke="#a78bfa" stroke-width="2"/>`).join('')}
    <circle cx="${X(L)}" cy="${Y(pts[L].v)}" r="11" fill="#7c3aed" opacity=".25"/><circle cx="${X(L)}" cy="${Y(pts[L].v)}" r="5.5" fill="#a78bfa"/>
    <text x="${Math.min(X(L),W-m.r-4)}" y="${Y(pts[L].v)-16}" text-anchor="end" fill="#f4f2fa" font-size="13" font-weight="700" font-family="Inter">${fmt(pts[L].v)} ${unit}</text>
    <line id="cur" x1="0" x2="0" y1="${m.t}" y2="${m.t+ih}" stroke="#a78bfa" stroke-dasharray="3 4" opacity="0"/>
    <rect x="${m.l}" y="${m.t}" width="${iw}" height="${ih}" fill="transparent" id="hit" style="touch-action:pan-y"/></svg><div class="tip" id="tip"></div>`;
  if(!$('#drawcss')){const s=document.createElement('style');s.id='drawcss';s.textContent='@keyframes draw{to{stroke-dashoffset:0}}';document.head.appendChild(s)}
  const tip=$('#tip',box),cur=$('#cur',box),svg=$('svg',box),hit=$('#hit',box);
  const move=e=>{const r=svg.getBoundingClientRect(),sc=W/r.width,x=(e.clientX-r.left)*sc;
    let bi=0,bd=1e9;pts.forEach((p,i)=>{const d=Math.abs(X(i)-x);if(d<bd){bd=d;bi=i}});
    const p=pts[bi];cur.setAttribute('x1',X(bi));cur.setAttribute('x2',X(bi));cur.setAttribute('opacity','1');
    tip.innerHTML=`<b class="num">${fmt(p.v)} ${unit}</b><span class="num">${ddmm(p.t)} · ${p.sets.map(s=>fmt(s.kg)+'×'+s.reps).join(', ')}</span>`;
    tip.style.left=Math.min(Math.max(X(bi)/sc,70),r.width-70)+'px';tip.style.top=(Y(p.v)/sc)+'px';tip.classList.add('on')};
  hit.addEventListener('pointermove',move);hit.addEventListener('pointerdown',move);
  hit.addEventListener('pointerleave',()=>{tip.classList.remove('on');cur.setAttribute('opacity','0')});
}
let rzT;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(location.hash==='#progressao')drawProg(false)},120)});
 
/* ================= TREINADOR (IA) ================= */
const COACH={state:'idle',sample:null,busy:false,ctl:null,hist:[],msgs:[],ex:null};
const COACH_RULES='Você é um treinador de musculação que responde dentro de um app de treino, em português do Brasil. Responda de forma prática e curta (no máximo cerca de 250 palavras), em texto simples, sem markdown: nada de asteriscos, # ou tabelas; para listas use linhas começando com hífen. Baseie-se SOMENTE nos dados do aluno abaixo e não invente números, cargas ou datas; se faltar dado, diga o que falta. Faça contas de séries com cuidado, conferindo os registros. Você não dá orientação médica: se houver dor, lesão ou doença, recomende procurar um médico ou fisioterapeuta.';
const PRESETS=[
 {g:'Revisar o que anotei',id:'series',label:'Revisar as séries que anotei',need:'logs',ask:'Revise as séries que anotei nos últimos 7 e 30 dias: quantas séries por exercício e por grupo muscular, comparando com o que está no meu plano. Aponte o que ficou faltando e o que está em excesso.'},
 {g:'Revisar o que anotei',id:'semana',label:'Resumo da minha semana',need:'logs',ask:'Faça um resumo dos últimos 7 dias: o que treinei, quantas séries, as cargas usadas e o que merece atenção.'},
 {g:'Revisar o que anotei',id:'prog',label:'Analisar minha progressão',need:'logs',ask:'Analise a evolução das minhas cargas: quais exercícios estão progredindo, quais estagnaram e o que fazer em cada caso.'},
 {g:'Meu plano',id:'equilibrio',label:'Meu plano está equilibrado?',need:'plan',ask:'Avalie o equilíbrio do meu plano: volume por grupo muscular, empurrar versus puxar, parte superior versus inferior e frequência. Sugira ajustes concretos.'},
 {g:'Meu plano',id:'descanso',label:'Quanto descansar entre séries?',need:'plan',ask:'Para cada exercício do meu plano, sugira o tempo de descanso entre as séries e justifique em uma linha.'},
 {g:'Meu plano',id:'aquec',label:'Como aquecer no dia ativo',need:'plan',ask:'Monte um aquecimento curto para o meu dia ativo, com base nos exercícios dele, indicando as séries de aproximação do primeiro exercício pesado.'},
 {g:'Sobre um exercício',id:'exec',label:'Revisar a execução',pick:true,ask:'Explique passo a passo como executar corretamente este exercício e o que devo sentir e observar durante a série. Dê um checklist para eu revisar minha própria execução.'},
 {g:'Sobre um exercício',id:'erros',label:'Erros comuns',pick:true,ask:'Liste os erros de execução mais comuns neste exercício, como identificar cada um e como corrigir.'},
 {g:'Sobre um exercício',id:'troca',label:'Sugerir substituto',pick:true,ask:'Sugira 3 exercícios substitutos para este, para quando o equipamento estiver ocupado ou eu quiser variar, explicando a diferença de cada um.'}
];
function coachContext(){
  const L=['PLANO ATUAL (dia ativo: '+activeDay().name+')'];
  plan.days.forEach(d=>L.push(d.name+': '+(d.items.length?d.items.map(it=>EXERCISES[it.ex].name+' ('+EXERCISES[it.ex].group+') '+it.sets+'x'+it.reps).join('; '):'vazio')));
  const vol={};plan.days.forEach(d=>d.items.forEach(it=>{const g=EXERCISES[it.ex].group;vol[g]=(vol[g]||0)+it.sets}));
  L.push('SÉRIES PLANEJADAS POR GRUPO (soma de todos os dias): '+(Object.keys(vol).length?Object.entries(vol).map(([g,n])=>g+' '+n).join(', '):'nenhuma'));
  L.push('REGISTROS DE CARGA DOS ÚLTIMOS 60 DIAS (data: séries, kg×reps)');
  const cut=Date.now()-60*864e5;let any=false;
  Object.keys(logs).forEach(id=>{const ss=(logs[id]||[]).filter(s=>new Date(s.t).getTime()>=cut);if(!ss.length||!EXERCISES[id])return;any=true;
    L.push('- '+EXERCISES[id].name+': '+ss.map(s=>ddmm(s.t)+' '+s.sets.length+' séries ('+s.sets.map(x=>fmt(x.kg)+'×'+x.reps).join(', ')+')').join(' | '))});
  if(!any)L.push('(nenhum registro salvo)');
  const wk=Date.now()-7*864e5;let ws=0,we=0;
  Object.values(logs).forEach(a=>(a||[]).forEach(s=>{if(new Date(s.t).getTime()>=wk){ws+=s.sets.length;we++}}));
  L.push('ÚLTIMOS 7 DIAS: '+we+' registros de exercício, '+ws+' séries no total. Hoje é '+new Date().toLocaleDateString('pt-BR')+'.');
  return L.join('\n').slice(0,60000);
}
function coachExOptions(){
  const cur=COACH.ex??(activeDay().items[0]?.ex??BY_NAME.get('Supino reto com barra').id);COACH.ex=cur;
  return GROUPS.map(g=>'<optgroup label="'+g+'">'+EXERCISES.filter(e=>e.group===g).map(e=>'<option value="'+e.id+'"'+(e.id===cur?' selected':'')+'>'+esc(e.name)+'</option>').join('')+'</optgroup>').join('');
}
function renderCoach(){
  const v=$('#v-treinador');
  const groups=[...new Set(PRESETS.map(p=>p.g))];
  v.innerHTML='<h1 class="h">Treinador <em>IA</em></h1><p class="sub">Escolha uma pergunta pronta. As respostas usam o seu plano e as cargas que você anotou.</p>'+
  '<div class="sec"><div class="card"><div id="cstatus" class="hint" style="margin-bottom:12px"></div>'+
  groups.map(g=>'<div class="cgroup"><h3>'+g+'</h3>'+(g==='Sobre um exercício'?'<div class="field" style="margin-bottom:10px;max-width:420px"><label for="coachex">Exercício</label><select class="inp" id="coachex">'+coachExOptions()+'</select></div>':'')+
    '<div class="presets">'+PRESETS.filter(p=>p.g===g).map(p=>'<button class="gbtn" data-coach="'+p.id+'">'+p.label+'</button>').join('')+'</div></div>').join('')+
  '<div class="chat" id="chat" aria-live="polite"></div><div class="bar" id="cstop" hidden><button class="btn sm" data-coach-stop="1">Parar resposta</button></div>'+
  '<p class="cnote">Respostas geradas por IA a partir dos seus dados. Não substituem profissional de educação física ou médico.</p></div></div>';
  COACH.msgs.forEach(m=>coachBubble(m.r,m.t,m.k));
  coachStatus();
  if(COACH.state==='idle'){COACH.state='loading';coachStatus();
    (async()=>{try{COACH.sample=(await (window.claude&&window.claude.use?window.claude.use('sample'):null))||null}catch(e){COACH.sample=null}
      COACH.state=COACH.sample?'ok':'off';if(location.hash==='#treinador')coachStatus()})()}
}
function coachStatus(){
  const s=$('#cstatus');if(!s)return;
  const on=COACH.state==='ok'&&!COACH.busy;
  $$('[data-coach]').forEach(b=>b.disabled=!on);
  s.textContent=COACH.state==='loading'?'Conectando ao Claude…':COACH.state==='off'?'O Treinador só funciona quando o site é aberto dentro do Claude, com a permissão ativada. O resto do site continua funcionando normalmente.':COACH.busy?'Respondendo…':'Pronto. Na primeira pergunta o Claude vai pedir sua permissão.';
  const st=$('#cstop');if(st)st.hidden=!COACH.busy;
}
function coachBubble(role,text,kind){
  const c=$('#chat');if(!c)return null;
  const d=document.createElement('div');d.className='msg '+(role==='u'?'u':'a')+(kind?' '+kind:'');d.textContent=text;c.appendChild(d);
  d.scrollIntoView({behavior:'smooth',block:'nearest'});return d;
}
function coachPush(role,text,kind){COACH.msgs.push({r:role,t:text,k:kind});return coachBubble(role,text,kind)}
const COACH_ERR={not_granted:'Você não autorizou o uso do Claude neste site.',sampling_disabled:'O Claude não está disponível para esta conta.',rate_limited:'Muitas perguntas em pouco tempo ou limite de uso atingido. Tente de novo mais tarde.',session_expired:'Sua sessão expirou. Entre de novo no Claude e tente novamente.',refused:'O Claude não respondeu a esta pergunta.',prompt_too_large:'Há dados demais para analisar de uma vez.',upstream_error:'Falha de conexão. Toque na pergunta de novo.'};
async function coachAsk(id){
  if(COACH.busy||COACH.state!=='ok')return;
  const p=PRESETS.find(x=>x.id===id);if(!p)return;
  const hasLogs=Object.values(logs).some(a=>a&&a.length),hasPlan=plan.days.some(d=>d.items.length);
  const exid=p.pick?+$('#coachex').value:null;
  coachPush('u',p.pick?p.label+': '+EXERCISES[exid].name:p.label);
  if(p.need==='logs'&&!hasLogs){coachPush('a','Você ainda não salvou nenhum treino. Em "Meu treino", marque as séries feitas e toque em "Salvar treino de hoje". Depois eu analiso.');return}
  if(p.need==='plan'&&!hasPlan){coachPush('a','Seu plano está vazio. Monte um dia em "Criar" e depois me pergunte de novo.');return}
  let ask=p.ask;
  if(p.pick){const e=EXERCISES[exid];ask+='\n\nEXERCÍCIO: '+e.name+' (grupo '+e.group+', equipamento '+e.equip+'). Passos de referência do app: '+e.steps.join(' ')+' Dica do app: '+e.tip}
  const turns=[{role:'user',content:COACH_RULES+'\n\nDADOS DO ALUNO\n'+coachContext()}];
  COACH.hist.slice(-6).forEach(h=>turns.push(h));
  turns.push({role:'user',content:ask});
  COACH.busy=true;COACH.ctl=new AbortController();coachStatus();
  const bub=coachPush('a','Pensando…','think');
  const rec=COACH.msgs[COACH.msgs.length-1];
  try{
    const {text,truncated}=await COACH.sample(turns,{cache:false,signal:COACH.ctl.signal,onText:({text})=>{bub.textContent=text;bub.classList.remove('think');rec.t=text;rec.k=''}});
    rec.t=text+(truncated?'\n\n(Resposta cortada. Pergunte de novo para ver mais.)':'');bub.textContent=rec.t;
    COACH.hist.push({role:'user',content:ask},{role:'assistant',content:text});
  }catch(e){
    if(e&&e.code==='cancelled'){rec.t=(e.text||'')||'Resposta interrompida.';bub.textContent=rec.t;bub.classList.remove('think')}
    else if(e&&e.code==='not_granted'||e&&e.code==='sampling_disabled'||e&&e.code==='not_declared'||e&&e.code==='capability_disabled'){COACH.state='off';bub.remove();COACH.msgs.pop()}
    else{rec.t=(e&&e.text?e.text+'\n\n':'')+((e&&COACH_ERR[e.code])||COACH_ERR.upstream_error);rec.k='err';bub.textContent=rec.t;bub.classList.remove('think');bub.classList.add('err')}
  }finally{COACH.busy=false;COACH.ctl=null;coachStatus()}
}
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-coach]');if(b){coachAsk(b.dataset.coach);return}
  if(ev.target.closest('[data-coach-stop]')&&COACH.ctl)COACH.ctl.abort();
});
document.addEventListener('change',ev=>{if(ev.target.id==='coachex')COACH.ex=+ev.target.value});
 
/* ================= EVENTOS ================= */
document.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-act]');if(!el)return;
  const a=el.dataset.act,ex=el.dataset.ex!==undefined?+el.dataset.ex:null;
  const item=()=>activeDay().items.find(i=>i.id===el.dataset.item);
  if(a==='closeov'){if(ev.target===el)el.remove();return}
  if(a==='close'){$(el.dataset.t==='detail'?'#ov-detail':'#ov-lib')?.remove();return}
  if(a==='info'){openDetail(ex);return}
  if(a==='add'){const e=addToDay(ex,+el.dataset.sets||3,el.dataset.reps||'10');const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);
    toast(`${e.name} adicionado ao ${activeDay().name}`);if(location.hash==='#criar')afterPlanChange();if(el.closest('#ov-detail'))$('#ov-detail').remove();return}
  if(a==='style'){const k=el.dataset.style;if(selected.has(k))selected.delete(k);else{selected.add(k);counts[k]=(counts[k]||0)+1;const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,12)}
    saveAll();renderStyles();renderRecs();return}
  if(a==='addtpl'){const s=el.dataset.style;TPL[s].forEach(([n,sets,reps])=>{const e=BY_NAME.get(n);if(e)addToDay(e.id,sets,reps)});
    const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,16);toast(`Treino de ${s} adicionado ao ${activeDay().name}`);afterPlanChange();return}
  if(a==='quick'){const g=el.dataset.g;TPL[g].slice(0,4).forEach(([n,sets,reps])=>{const e=BY_NAME.get(n);if(e)addToDay(e.id,sets,reps)});
    const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);toast(`${g} adicionado ao ${activeDay().name}`);afterPlanChange();return}
  if(a==='combo'){const A=el.dataset.a,B=el.dataset.b;const nd={id:uid(),name:`${A} + ${B}`,items:[]};plan.days.push(nd);plan.active=nd.id;
    TPL[A].slice(0,4).concat(TPL[B].slice(0,3)).forEach(([n,sets,reps])=>{const e=BY_NAME.get(n);if(e)addToDay(e.id,sets,reps)});
    counts[B]=(counts[B]||0);saveAll();const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,18);toast(`Dia ${A} + ${B} criado`);renderPlanner();renderRecs();
    $('#planner').scrollIntoView({behavior:'smooth',block:'start'});return}
  if(a==='day'){plan.active=el.dataset.id;saveAll();if(el.dataset.re==='treino')renderTreino();else{renderPlanner();renderRecs()}return}
  if(a==='dayadd'){const n=plan.days.length;const nd={id:uid(),name:'Dia '+String.fromCharCode(65+(n%26)),items:[]};plan.days.push(nd);plan.active=nd.id;saveAll();renderPlanner();renderRecs();return}
  if(a==='daydel'){if(plan.days.length<2)return;plan.days=plan.days.filter(d=>d.id!==plan.active);plan.active=plan.days[0].id;saveAll();renderPlanner();renderRecs();return}
  if(a==='openlib'){openLib();return}
  if(a==='libg'){const st=libStates[el.dataset.lib];st.g=el.dataset.g;st.lim=60;$$('[data-act=libg]',el.parentNode).forEach(b=>b.setAttribute('aria-pressed',b===el));libList(el.dataset.lib);return}
  if(a==='libmore'){libStates[el.dataset.lib].lim+=60;libList(el.dataset.lib);return}
  if(a==='setsinc'||a==='setsdec'){const it=item();if(a==='setsinc'&&it.sets<10){it.sets++;it.rows.push({kg:'',reps:'',done:false})}else if(a==='setsdec'&&it.sets>1){it.sets--;it.rows.pop()}saveAll();renderPlanner();return}
  if(a==='mvup'||a==='mvdn'){const items=activeDay().items,i=items.findIndex(x=>x.id===el.dataset.item),j=a==='mvup'?i-1:i+1;if(j>=0&&j<items.length){[items[i],items[j]]=[items[j],items[i]]}saveAll();renderPlanner();return}
  if(a==='rm'){const d=activeDay();d.items=d.items.filter(x=>x.id!==el.dataset.item);saveAll();afterPlanChange();return}
  if(a==='done'){const it=item(),r=it.rows[+el.dataset.row];r.done=!r.done;el.setAttribute('aria-pressed',r.done);saveAll();if(r.done){const b=el.getBoundingClientRect();burst(b.left+b.width/2,b.top+b.height/2,8)}return}
  if(a==='addset'){const it=item();it.rows.push({kg:'',reps:'',done:false});it.sets=it.rows.length;saveAll();renderTreino();return}
  if(a==='rmset'){const it=item();if(it.rows.length>1){it.rows.pop();it.sets=it.rows.length;saveAll();renderTreino()}return}
  if(a==='saveday'){saveDay();return}
  if(a==='metric'){prog.metric=el.dataset.m;$$('[data-act=metric]').forEach(b=>b.setAttribute('aria-pressed',b===el));drawProg(true);return}
  if(a==='quicklog'){
    const name=$('#qex').value.trim(),e=BY_NAME.get(name),kg=num($('#qkg').value),reps=$('#qreps').value.trim();
    if(!e){toast('Escolha um exercício da lista.');$('#qex').focus();return}
    if(kg===null||!reps){toast('Informe carga e repetições.');return}
    (logs[e.id]=logs[e.id]||[]).push({t:new Date().toISOString(),sets:[{kg,reps}]});saveAll();prog.ex=e.id;
    const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,14);toast('Carga anotada');renderProg();return}
});
document.addEventListener('input',ev=>{
  const t=ev.target;
  if(t.dataset.actIn==='libq'){const st=libStates[t.dataset.lib];st.q=t.value;st.lim=60;libList(t.dataset.lib);return}
  if(t.id==='dayname'){activeDay().name=t.value||'Dia';saveAll();$$('.day:not(.new)').forEach(b=>{if(b.dataset.id===plan.active)b.firstChild.textContent=activeDay().name});return}
  const f=t.dataset.f;if(!f)return;
  const it=activeDay().items.find(i=>i.id===t.dataset.item);if(!it)return;
  if(f==='plreps')it.reps=t.value;else it.rows[+t.dataset.row][f]=t.value;
  saveAll();
});
document.addEventListener('change',ev=>{if(ev.target.id==='pex'){prog.ex=+ev.target.value;drawProg(true)}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeTop()});
 
route();
 