import React, { Component } from 'react'
import axios from 'axios'
import Global from '../Global';
import { Navigate } from 'react-router-dom';

export default class CreateCoche extends Component {
    url=Global.apiCoches;
    cajaMarca=React.createRef();
    cajaModelo=React.createRef();
    cajaConductor=React.createRef();
    cajaImagen=React.createRef();
    state={
        status:false
    }
    insertarCoche=(event)=>{
        event.preventDefault();
        var request="api/coches/insertcoche";
        let coche={
            marca:this.cajaMarca.current.value,
            modelo:this.cajaModelo.current.value,
            conductor:this.cajaConductor.current.value,
            imagen:this.cajaImagen.current.value
        }
        console.log(coche);
        axios.post(this.url+request,coche).then(response=>{
            console.log("response",response);
            this.setState({
                status:true
            });
        });
    }
  render() {
    return (
       <div>
        {
            this.state.status == true &&
            <Navigate to="/"/>
        }
        <h1 style={{color:"blue"}}>Create Departamento</h1>
        <form onSubmit={this.insertarCoche}>
            <label>Marca:</label>
            <input type="text" className='form-control' ref={this.cajaMarca}/>
            <label>Modelo:</label>
            <input type="text" className='form-control' ref={this.cajaModelo}/>
            <label>Conductor:</label>
            <input type="text"  className='form-control' ref={this.cajaConductor}/>
            <label>Imagen</label>
            <input type="text"  className='form-control' ref={this.cajaImagen}/>
            <button type="submit" className='btn btn-primary mt-2'>Create Coche</button>

        </form>
        </div>
    )
  }
}
