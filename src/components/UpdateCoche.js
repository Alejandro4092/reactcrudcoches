import React, { Component } from 'react'
import { Navigate } from 'react-router-dom'
import axios from 'axios'
import Global from '../Global'

export default class UpdateCoche extends Component {
    url= Global.apiCoches;
   
    cajaId = React.createRef();
    cajaMarca = React.createRef();
    cajaModelo = React.createRef();
    cajaConductor = React.createRef();
    cajaImagen = React.createRef();
     state={
        status:false

    }
    UpdateCoche = (event) => {
        event.preventDefault();
        let request="api/coches/updatecoche";

        let coche={
            idCoche:this.props.id,
            marca:this.cajaMarca.current.value,
            modelo:this.cajaModelo.current.value,
            conductor:this.cajaConductor.current.value,
            imagen:this.cajaImagen.current.value
        }
        axios.put(this.url+request,coche).then(response=>{
            console.log("Actualizado", response.data);
            this.setState({
                status:true
            });
        })
    }
   
    render() {

        return (
            <div>
                {
                    this.state.status === true &&
                    <Navigate to="/" />
                }
                <h1>Update departamento</h1>
                <form>
                    <label>Id:</label>
                    <input type="text" className='form-control' ref={this.cajaId}  defaultValue={this.props.id} />
                    <label>Marca:</label>
                     <input type="text" className='form-control' ref={this.cajaMarca} defaultValue={this.props.marca}  />
                     <label>Modelo:</label>
                     <input type="text" className='form-control' ref={this.cajaModelo} defaultValue={this.props.modelo} />
                      <label>Conductor</label>
                     <input type="text" className='form-control' ref={this.cajaConductor} defaultValue={this.props.conductor} />
                     <label>Imagen</label>
                     <input type="text" className='form-control' ref={this.cajaImagen} defaultValue={this.props.imagen} />
                     
                     <button type="submit" className='btn btn-primary mt-2' onClick={this.UpdateCoche}>Update Departamento</button>

                </form>
            </div>
        )
    }
}
