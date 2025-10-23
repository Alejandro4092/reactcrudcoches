import React, { Component } from 'react';
import loadingImage from './../assets/images/loading.jpg'
import Global from '../Global';
import axios from 'axios';
import { NavLink } from 'react-router-dom';

export default class HomeCoches extends Component {
    url=Global.apiCoches;
    state={
        coches:[],
        idCoche:0,
        status:false

    }
    loadCoches=()=>{
        let request="api/coches";
        axios.get(this.url+request).then(response=>{
            console.log("coches cargados");
            this.setState({
                status:true,
                coches:response.data
            })

        })

    }
    deleteCoche= (idCoche) => {
        console.log("Eliminando coche con id: " + idCoche);
        let request = "api/coches/deletecoche/" + idCoche;
        axios.delete(this.url + request).then(response => {
            console.log("Eliminado", response.data);
           this.loadCoches();
        })
    }
  
    componentDidMount=()=>{
        this.loadCoches();
    }
	render() {
		 if (this.state.status == false) {
            return (<div style={{ margin: "auto", width: "50%" }}>
                <img src={loadingImage} alt="loading..." />
            </div>)
        } else {
            return (
                <div style={{ margin: "auto", width: "50%" }}>
                    <table className='table table-dark'>
                        <thead>
                            <tr>
                                <th>Marca</th>
                                <th>Modelo</th>
                                <th>Imagen</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                this.state.coches.map((coche, index) => {
                                    return (<tr key={index}>
                                        <td>{coche.marca}</td>
                                        <td>{coche.modelo}</td>
                                        <td>
                                            {coche.imagen ? (
                                                <img style={{width:"100px",height:"100px"}} src={coche.imagen} alt={coche.marca + ' ' + coche.modelo} />
                                            ) : null}
                                        </td>
                                        <td>
                                            <button onClick={()=>{
                                                this.deleteCoche(coche.idCoche);
                                            }} className='btn btn-danger'>Delete</button>
                                            <NavLink className="btn btn-info" to={"/details/"+coche.idCoche}>Details</NavLink>
                                            <NavLink className="btn btn-info" to={"/update/" + coche.idCoche + "/" + coche.marca + "/" + coche.modelo+"/"+coche.conductor}>Update</NavLink>
                                        </td>
                                    </tr>)
                                })
                            }
                        </tbody>
                    </table>
                </div>
            )
        }
	}
}
