# Ritmo 2027

Painel pessoal com a pesagem de 79,0 kg em 27/12/2026, a meta de 73,0 kg até 31/03/2027 e o cardápio diário.

## Abrir no computador

Para uma prévia, abra `index.html` no navegador. Para testar também o modo offline, rode `node server.mjs` nesta pasta e visite [localhost:8080](http://localhost:8080). O servidor é opcional e usa apenas o Node.js.

## Abrir no celular

- **Para usar e instalar.** Publique `index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `icon.png` e `icon-512.png` juntos em uma hospedagem estática com HTTPS. Abra o endereço no celular. No iPhone, use o menu Compartilhar do Safari para adicionar à Tela de Início. No Android, procure a opção de instalar ou adicionar à tela inicial no menu do navegador. Após a primeira visita com internet, o app pode abrir offline.
- **Para testar no mesmo Wi-Fi.** Rode `node server.mjs --lan` e abra no celular `http://IP-DO-COMPUTADOR:8080`. No Windows, `ipconfig` mostra o endereço IPv4 do Wi-Fi. O firewall pode precisar permitir o Node.js em redes privadas. Esse teste usa HTTP e serve para abrir e experimentar o app enquanto o computador estiver ligado.

## Usar o painel

- **Painel** mostra a pesagem informada e a referência de 2.000 kcal/dia. A conta considera 34 anos, sexo masculino, 1,80 m, 79 kg, caminhada de 4 km cinco vezes na semana e pouca atividade no restante do dia.
- **Exercícios** compara o gasto estimado de caminhada (4 km), corrida (5 km) e trote intercalado (5 km).
- **Cardápio** mostra horários, porções e calorias estimadas, três frutas para variar o café da tarde e três opções de jantar leve. A estimativa das torradas parte de 18,3 g de Magic Toast Original.
