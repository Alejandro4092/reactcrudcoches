import React, { Component } from 'react'
import axios from 'axios'
import Global from '../Global';
import { Navigate } from 'react-router-dom';

export default class DetailsCoches extends Component {
    url=Global.apiCoches;
   
    state={
       
        coche:[]
    }
    loadCoche=()=>{
    let idCoche=this.props.idCoche;
    let request="api/coches/findcoche/"+idCoche;
    axios.get(this.url+request).then(response=>{
         console.log("ID COCHE EN DETALLES: "+this.props.idCoche);
        this.setState({
            coche:response.data,
            
        })
    })
}
componentDidMount=()=>{
    this.loadCoche();
}

  render() {
    return (
     <div>
                
                <h1>Update departamento</h1>
               <table className='table table-dark'>
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Marca</th>
                                <th>Modelo</th>
                                <th>Conductor</th>
                                
                            </tr>
                        </thead>
                        <tbody>
                            {
                                <tr>
                                        <td>{this.state.coche.idCoche}</td>
                                        <td>{this.state.coche.marca}</td>
                                        <td>{this.state.coche.modelo}</td>
                                        <td>{this.state.coche.conductor}</td>
                                    </tr>
                                
                            }
                        </tbody>
                    </table>
            </div>
    )
  }
}
