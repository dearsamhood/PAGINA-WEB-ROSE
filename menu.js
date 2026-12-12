// ROSĒ · Datos del menú
// Cada producto: [nombre, descripción, precio, 'desde' (opcional), sabores (opcional)]
// Si el precio es [caliente, frío], se muestran dos columnas.
const M={
alimentos:{t:'Alimentos',ico:'fork',tabs:[
 ['Para empezar',[['Ensaladas',[
   ['Espárragos del huerto','Espárragos asados y frescos, con champiñones, tomate cherry, pesto, queso crema y frutos secos.',150],
   ['Frutos del bosque','Ensalada fresca y frutal, con frutos rojos, roast beef, queso cottage, nueces y almendras.',150],
   ['César','Ensalada fresca y crujiente, con pollo, lechuga, crutones, parmesano y pistache.',150]]],
  ['Charcutería',[['Tabla de charcutería','Selección de quesos, carnes frías, pan brioche, galletas artesanales, frutos secos, chocolates y fruta de temporada.',150]]]]],
 ['Entre panes',[['Sándwiches',[
   ['Arrachera','Sándwich jugoso y sabroso, con arrachera, cebolla caramelizada, aguacate, queso y mayonesa al ajo.',150],
   ['Pollo al pesto','Sándwich fresco y cremoso, con pollo al pesto, nueces, parmesano, aguacate y tomate confitado.',150],
   ['Americano','Sándwich sustancioso y salado, con filete de res, cebolla caramelizada, pepinillos, queso y jamón.',150]]],
  ['Croissants',[['Roast Beef','Croissant dorado y crujiente, con roast beef, queso, champiñones, pesto, nueces y espinacas.',150],
   ['Argentino','Croissant dorado, con chistorra, queso, aguacate, cebolla caramelizada y chipotle.',150]]],
  ['Brioche',[['Brioche de Pollo','Brioche dorado y cremoso, con pollo a la plancha, queso fundido, tomate cherry y miel con chipotle.',150],
   ['Brioche de Tocino','Brioche dorado y crujiente, con tocino, queso manchego fundido y salsa bechamel.',150]]]]],
 ['Pastas',[['Pasta',[
   ['Ravioles de Queso Ricotta','Ravioles rellenos de ricotta y espinacas, con salsa cremosa de quesos, champiñones al pesto y parmesano.',150],
   ['Pasta del Huerto y Filete','Pasta al pesto y filete de res a la parrilla, con tomate cherry asado, queso fresco y cebolla caramelizada.',150],
   ['Fusilli al Fuego con pollo','Fusilli cremoso y ligeramente picante, con pollo dorado, tocino, queso parmesano y salsa macha.',150],
   ['Lasaña a los Cuatro Quesos','Lasaña horneada y gratinada, con salsa boloñesa, bechamel y parmesano.',150]]]]],
 ['Cortes y carnes',[['Carne',[
   ['Pechuga de Pollo con Ravioles','Pechuga de pollo a la plancha con finas hierbas, acompañada de ravioles de ricotta y espinacas en salsa cremosa de quesos.',150],
   ['Filete de Res Marinado','Dos medallones de res asados, con salchicha ahumada, espárragos, tomate cherry y cebolla cambray.',150],
   ['Filete con Espárragos','Medallones de res marinados, con espárragos asados, puré de papa y mantequilla al romero.',150],
   ['Filete con Ensalada de Frutos del Bosque','Medallones de res marinados, con frutos rojos, hierbas frescas, queso cottage y roast beef.',150]]]]]]},
bebidas:{t:'Bebidas',ico:'cup',tabs:[
 ['Café',[['Clásicos',[
   ['Americano','Café intenso y ligero, preparado con espresso y agua.',[40,70]],
   ['Cappuccino','Café cremoso y espumoso, con espresso y leche.',[60,70]],
   ['Flat white','Café suave y sedoso, con espresso y leche vaporizada.',[65,75]],
   ['Mocaccino','Café dulce e intenso, con espresso, chocolate y leche.',[65,50]],
   ['Cold brew','Café frío y refrescante, de extracción lenta en agua.',[65,50]]],1],
  ['Lattes',[['Latte','Café suave y cremoso, con espresso y leche.',[70,75]],
   ['Cheesecake latte','Café cremoso y dulce, con leche y sabor a cheesecake.',[70,75]],
   ['Caramel latte','Café dulce y cremoso, con espresso, leche y caramelo.',[75,75]],
   ['Pistache latte','Café suave y aromático, con leche y pistache.',[80,90]],
   ['Tiramisú latte','Café cremoso y delicado, con notas de tiramisú.',[80,85]]],1],
  ['Filtrados',[['V60','Café de filtrado manual, limpio y aromático.',65],['Prensa francesa','Café de cuerpo pleno, preparado por inmersión.',60]]]]],
 ['Tés y tisanas',[['Especialidades',[
   ['Matcha Latte','Bebida cremosa y vegetal, con matcha y leche.',[65,75]],
   ['Taro Latte','Bebida suave y dulce, con taro y leche.',[65,75]],
   ['Chai Latte','Bebida especiada y aromática, con chai y leche.',[65,75]]],1],
  ['Tés y tisanas',[['Planeta Tierra','Bebida fría y refrescante, de preparación especial.',[0,75]],
   ['Nube de fresa','Bebida fría y dulce, con notas de fresa.',[0,75]],
   ['Té herbal','Infusión ligera y aromática de hierbas.',[50,60]],
   ['María Bonita','Infusión especial de sabor aromático.',[65,90]],
   ['Sueños de Frida','Infusión especial de sabor aromático.',[65,75]],
   ['Rojo Mío','Infusión especial de sabor aromático.',[65,75]],
   ['La Vida en Rosa','Infusión especial de sabor aromático.',[65,75]]],1]]],
 ['Frappés',[['Frappés',[
   ['Taro','Bebida fría, cremosa y dulce, con sabor a taro.',80],
   ['Nutella','Bebida fría y cremosa, con sabor a chocolate y avellana.',80],
   ['Matcha','Bebida fría y ligeramente herbal, con matcha.',80],
   ['Mazapán','Bebida fría y dulce, con sabor a mazapán.',80],
   ['Pay de limón','Bebida fría y cremosa, con notas cítricas de limón.',80],
   ['Clásico café','Bebida fría e intensa, con sabor a café.',80],
   ['Cookies and cream','Bebida fría y cremosa, con galleta y crema.',80],
   ['Cheesecake con frutos rojos','Bebida fría y cremosa, con sabor a cheesecake y frutos rojos.',80],
   ['Chocolate Dubái y fresas','Bebida fría y dulce, con chocolate y fresas.',85]]]]],
 ['Alcohol',[['Vinos',[
   ['Descorche de botella','Selección de vinos tintos, rosados y blancos, en constante renovación. Consulta la recomendación de temporada.',450,'desde'],
   ['Copa de vino','Selección de vinos disponibles por copa, según las botellas de temporada.',85]]],
  ['Coctelería',[
   ['Rosē','Cóctel afrutado y delicado, con vino rosado y frutos rojos.',140],
   ['Amor','Cóctel dulce y frutal, con vino tinto y frutas doradas.',140],
   ['Pensamiento','Cóctel aromático y equilibrado, con vino blanco, brandy y frutos azules.',140],
   ['Mojito de vino tinto','Cóctel refrescante y frutal, con ron blanco, limón, hierbabuena y vino tinto.',140],
   ['Mojito de frutos rojos','Cóctel fresco y afrutado, con ron blanco, limón, hierbabuena y frutos rojos.',140],
   ['Mojito de maracuyá','Cóctel tropical y refrescante, con ron blanco, limón, hierbabuena y maracuyá.',140],
   ['Alfonso XIII','Cóctel intenso y cremoso, con brandy, Baileys y licor de café.',95],
   ['Carajillo','Cóctel aromático y dulce, con espresso, Licor 43 y Conejo Turín.',120],
   ['Canela Ahumada','Cóctel especiado y cítrico, con tequila, canela, jamaica y naranja.',140],
   ['Luna Roja','Cóctel frutal y cítrico, con sangría, limón y tequila.',140],
   ['Cielo Azul','Cóctel cítrico y refrescante, con limón, toronja y tequila.',140],
   ['Gin Tonic de frutos rojos','Cóctel fresco y afrutado, con ginebra, agua tónica y frutos rojos.',140],
   ['Piña colada','Cóctel tropical y cremoso, con piña, crema de coco y ron.',140],
   ['Mimosa','Cóctel ligero y cítrico, con vino espumoso y jugo de naranja.',100]]]]],
 ['Sin alcohol',[['Limonadas',[
   ['Natural','Limonada clásica, fresca y equilibrada.',60],
   ['Mineral','Limonada con agua mineral, burbujeante y cítrica.',65],
   ['Limonada ROSĒ','La limonada de la casa, frutal y refrescante.',65],
   ['Blue Flowers','Limonada floral de color azul, fresca y ligera.',70],
   ['Maracuyá','Limonada tropical, con pulpa de maracuyá.',70]]],
  ['Chocolate',[['Chocolate y avellana','Bebida caliente y cremosa, con chocolate y avellana.',70],
   ['Chocolate y nuez','Bebida caliente y suave, con chocolate y nuez.',75]]],
  ['Gasificadas',[['Refresco','Coca-Cola, Fresca, Sprite, Fanta, Mundet.',35,0,['Coca-Cola','Fresca','Sprite','Fanta','Mundet']],
   ['Agua mineral','Bebida ligera y burbujeante, de agua gasificada.',35]]]]]]},
postres:{t:'Postres',ico:'cake',dk:1,tabs:[
 ['',[['Cheesecakes',[
   ['Cheesecake','Pastel de queso cremoso y suave, disponible en distintos sabores.',100,0,['Frutos rojos','Cajeta, nueces y almendras','Chocolate, Nutella y fresas','Galleta Oreo y Nutella','Chocolate Dubái','Galleta Lotus','Pay de limón']]]],
  ['Crepas',[['Crepas','Crepa dorada y suave, rellena de una mezcla cremosa y personalizable.',110,0,['Chocolate','Chocolate Dubái','Frutos rojos','Oreo','Pay de limón','Cajeta','Brownie','Lotus']]]],
  ['French Toast',[['Nutella y fresas','Pan dorado y suave, bañado en tres leches, con fresas, Nutella y miel.',110],
   ['Tiramisú','Pan dorado y cremoso, bañado en tres leches de café, con mascarpone y chocolate semiamargo.',110],
   ['Frutos Rojos','Pan dorado y suave, bañado en tres leches, con frutos rojos, queso crema y chocolate blanco.',110]]],
  ['Otros',[['Brownie','Brownie dulce y cremoso, con Nutella, cheesecake, fresas y salsa de Baileys y miel.',110],
   ['Panecito','Pan de mantequilla suave, con puré de frutos rojos, fruta natural y syrup.',110],
   ['Rebanada de pastel','Selección de pastelería con sabores disponibles del día.',110],
   ['Macaroons','Galleta francesa delicada y crujiente, rellena de ganache de chocolate.',110],
   ['Waffle','Waffle con frutos rojos, fruta fresca, queso crema y mini cheesecake.',110]]],
  ['De temporada',[['Jardines Florales','Tarta de vainilla y almendra, con cremoso de pistache, gel de frambuesa y mousse de queso.',90]]]]]]}
};
