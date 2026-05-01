const users = [{"id":1,"first_name":"Stirling","last_name":"Swatradge","email":"sswatradge0@over-blog.com","gender":"Male","ip_address":"174.53.175.14"},
{"id":2,"first_name":"Hailee","last_name":"Baress","email":"hbaress1@issuu.com","gender":"Female","ip_address":"190.209.129.134"},
{"id":3,"first_name":"Gard","last_name":"Fealey","email":"gfealey2@craigslist.org","gender":"Male","ip_address":"208.204.110.133"},
{"id":4,"first_name":"Shanan","last_name":"Reinger","email":"sreinger3@washingtonpost.com","gender":"Male","ip_address":"98.116.154.128"},
{"id":5,"first_name":"Hillier","last_name":"Radbourn","email":"hradbourn4@altervista.org","gender":"Male","ip_address":"39.71.228.189"},
{"id":6,"first_name":"Broderic","last_name":"Matley","email":"bmatley5@digg.com","gender":"Male","ip_address":"30.95.213.140"},
{"id":7,"first_name":"Demetri","last_name":"Broose","email":"dbroose6@whitehouse.gov","gender":"Male","ip_address":"65.211.189.201"},
{"id":8,"first_name":"Bob","last_name":"Riepel","email":"briepel7@fc2.com","gender":"Male","ip_address":"168.153.238.241"},
{"id":9,"first_name":"Pembroke","last_name":"Biaggi","email":"pbiaggi8@dropbox.com","gender":"Male","ip_address":"15.61.133.130"},
{"id":10,"first_name":"Candie","last_name":"Ostrich","email":"costrich9@pbs.org","gender":"Female","ip_address":"219.140.227.27"},
{"id":11,"first_name":"Jedidiah","last_name":"Harme","email":"jharmea@smh.com.au","gender":"Male","ip_address":"208.67.21.147"},
{"id":12,"first_name":"Alessandra","last_name":"Kingscott","email":"akingscottb@constantcontact.com","gender":"Female","ip_address":"167.95.226.160"},
{"id":13,"first_name":"Hymie","last_name":"Malser","email":"hmalserc@wsj.com","gender":"Male","ip_address":"61.144.2.82"},
{"id":14,"first_name":"Davin","last_name":"Golds","email":"dgoldsd@fema.gov","gender":"Male","ip_address":"21.113.243.6"},
{"id":15,"first_name":"Davida","last_name":"Rhodes","email":"drhodese@ed.gov","gender":"Female","ip_address":"66.226.245.49"},
{"id":16,"first_name":"Stefano","last_name":"Sawyer","email":"ssawyerf@simplemachines.org","gender":"Male","ip_address":"47.187.197.5"},
{"id":17,"first_name":"Roch","last_name":"Titcomb","email":"rtitcombg@independent.co.uk","gender":"Female","ip_address":"34.110.223.123"},
{"id":18,"first_name":"Asia","last_name":"Hardage","email":"ahardageh@prlog.org","gender":"Female","ip_address":"113.190.194.190"},
{"id":19,"first_name":"Torin","last_name":"Francecione","email":"tfrancecionei@bbb.org","gender":"Male","ip_address":"110.189.90.49"},
{"id":20,"first_name":"Monro","last_name":"Smieton","email":"msmietonj@wikimedia.org","gender":"Male","ip_address":"25.59.151.141"},
{"id":21,"first_name":"Stefano","last_name":"Whiteside","email":"swhitesidek@google.co.uk","gender":"Male","ip_address":"216.202.106.248"},
{"id":22,"first_name":"Trish","last_name":"Arnall","email":"tarnalll@sourceforge.net","gender":"Female","ip_address":"79.78.47.215"},
{"id":23,"first_name":"Burty","last_name":"Gierth","email":"bgierthm@miibeian.gov.cn","gender":"Male","ip_address":"253.209.11.91"},
{"id":24,"first_name":"Nobe","last_name":"Cardoo","email":"ncardoon@blogs.com","gender":"Male","ip_address":"237.255.245.4"},
{"id":25,"first_name":"Elwood","last_name":"Roust","email":"erousto@japanpost.jp","gender":"Male","ip_address":"56.89.196.10"},
{"id":26,"first_name":"Meade","last_name":"Pulsford","email":"mpulsfordp@dmoz.org","gender":"Male","ip_address":"69.50.0.80"},
{"id":27,"first_name":"Mattheus","last_name":"Churms","email":"mchurmsq@stanford.edu","gender":"Male","ip_address":"206.106.104.181"},
{"id":28,"first_name":"Eduardo","last_name":"Clinkard","email":"eclinkardr@ebay.com","gender":"Male","ip_address":"33.124.65.142"},
{"id":29,"first_name":"Britta","last_name":"Hirtzmann","email":"bhirtzmanns@archive.org","gender":"Female","ip_address":"51.249.177.74"},
{"id":30,"first_name":"Ginger","last_name":"Skipworth","email":"gskipwortht@naver.com","gender":"Female","ip_address":"84.8.100.147"},
{"id":31,"first_name":"Alfred","last_name":"Heale","email":"ahealeu@furl.net","gender":"Male","ip_address":"187.209.142.237"},
{"id":32,"first_name":"Allx","last_name":"Luby","email":"alubyv@yolasite.com","gender":"Female","ip_address":"227.8.149.133"},
{"id":33,"first_name":"Wilfred","last_name":"Pundy","email":"wpundyw@furl.net","gender":"Agender","ip_address":"25.202.106.250"},
{"id":34,"first_name":"Karil","last_name":"Allder","email":"kallderx@de.vu","gender":"Female","ip_address":"113.64.34.91"},
{"id":35,"first_name":"Dorine","last_name":"Kubis","email":"dkubisy@wiley.com","gender":"Female","ip_address":"177.88.182.183"},
{"id":36,"first_name":"Zarla","last_name":"Whiten","email":"zwhitenz@barnesandnoble.com","gender":"Female","ip_address":"16.1.154.7"},
{"id":37,"first_name":"Giles","last_name":"Innott","email":"ginnott10@xrea.com","gender":"Male","ip_address":"27.83.227.244"},
{"id":38,"first_name":"Fern","last_name":"Cruickshank","email":"fcruickshank11@cdc.gov","gender":"Non-binary","ip_address":"141.7.45.142"},
{"id":39,"first_name":"Demetre","last_name":"Haglinton","email":"dhaglinton12@auda.org.au","gender":"Male","ip_address":"9.113.93.220"},
{"id":40,"first_name":"Ira","last_name":"Larne","email":"ilarne13@infoseek.co.jp","gender":"Male","ip_address":"160.82.137.9"},
{"id":41,"first_name":"Terry","last_name":"Halston","email":"thalston14@google.fr","gender":"Male","ip_address":"233.192.83.91"},
{"id":42,"first_name":"Ricardo","last_name":"Maykin","email":"rmaykin15@networksolutions.com","gender":"Male","ip_address":"120.75.55.185"},
{"id":43,"first_name":"Bertrand","last_name":"Robb","email":"brobb16@wikispaces.com","gender":"Male","ip_address":"201.100.64.70"},
{"id":44,"first_name":"Hamnet","last_name":"Finci","email":"hfinci17@privacy.gov.au","gender":"Male","ip_address":"222.195.197.215"},
{"id":45,"first_name":"Ysabel","last_name":"Prevett","email":"yprevett18@eventbrite.com","gender":"Female","ip_address":"253.182.177.28"},
{"id":46,"first_name":"Milt","last_name":"Rudinger","email":"mrudinger19@europa.eu","gender":"Male","ip_address":"185.254.56.213"},
{"id":47,"first_name":"Dugald","last_name":"Spain-Gower","email":"dspaingower1a@imgur.com","gender":"Male","ip_address":"83.230.126.37"},
{"id":48,"first_name":"Duky","last_name":"Risbridger","email":"drisbridger1b@unblog.fr","gender":"Male","ip_address":"149.135.178.109"},
{"id":49,"first_name":"Clarey","last_name":"Crees","email":"ccrees1c@examiner.com","gender":"Female","ip_address":"28.44.198.178"},
{"id":50,"first_name":"Wilton","last_name":"Cratchley","email":"wcratchley1d@webnode.com","gender":"Male","ip_address":"88.201.227.94"}]

let BuscarId = parseInt(prompt("Ingrese el ID del usuario"))
let encontrado = false

users.forEach(( user ) => {
    if (user.id === BuscarId){
        const msg = `Datos del usuario encontrados:
        Nombre: ${user.first_name}.
        Apellido: ${user.last_name}.
        Email: ${user.email}.
        Genero: ${user.gender}.
        Ip: ${user.ip_address}`;
        console.log(msg);
        encontrado = true;
        
    }
})  
if (!encontrado) {
    console.log("Usuario no registrado")
}


const usuariosFemeninos = users.filter((user)=>{
   return user.gender === "Female";
})
const usuariosMasculinos = users.filter((user)=>{
   return user.gender === "Male";
})

conteoMujeres = usuariosFemeninos.length
conteoHombres = usuariosMasculinos.length
console.log(
    `cantidad de mujeres:${conteoMujeres}
    cantidad de hombres:${conteoHombres}`)