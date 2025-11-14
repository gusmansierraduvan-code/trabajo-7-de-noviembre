function login(){

event.preventDefault();  //evita que la pagina se recargue

// crear variables para el usuario y la contraseña 

const usuario='Guzman';
const clave='1234';

// solicitar al usuario que ingrese su nombre de usuario y contraseña

const campo_usuario=document.getElementById('username').value;
const campo_clave=document.getElementById('password').value;

// validar si el usuario y la contraseña son correctos

if(campo_usuario===usuario && campo_clave===clave){
    alert('Inicio de sesión exitoso');

    // direccionar a la página de inicio
    window.location.href='inicio.html';

}  
else{
    alert('Usuario o contraseña incorrectos');
}
// redirigir a la página de inicio
}
const listado_productos=[];

function saveProduct(){

    const producto=document.getElementById('nombre').value;
    const precio=parseFloat(document.getElementById('precio').value);
    const cantidad=parseInt(document.getElementById('cantidad').value);


    if(producto==='' || isNaN(precio) || isNaN(cantidad)){
        alert('Por favor complete todos los campos correctamente');
    }
    else{
        //crea el objeto producto
        const productos={
            nombre:producto,
            precio:precio,
            cantidad:cantidad
        };
            //agrega el objeto al  listado
        listado_productos.push(productos);
        alert(`producto guardado correctamente. ${productos['nombre']}`);


        //limpiar los campos del formulario
        document.getElementById('productForm').reset();
    
    }

    mostrarProductos();
}

function mostrarProductos(){
    //obtener el contenedor donde se mostraran los productos

    const tabla=document.getElementById('productTableBody');
    tabla.innerHTML='';


        listado_productos.forEach((pro)=>{
            const fila=`
            <tr>
                <td>${pro.nombre}</td>
                <td>${pro.precio}</td>
                <td>${pro.cantidad}</td>
            </tr>
        `
    tabla.innerHTML+=fila;
    });
}