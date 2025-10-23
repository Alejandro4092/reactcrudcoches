import React, { Component, use } from 'react'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import HomeCoches from './components/HomeCoches'
import MenuCoches from './components/MenuCoches'
import CreateCoche from './components/CreateCoche'
import DetailsCoches from './components/DetailsCoches'
import { useParams } from 'react-router-dom';
import UpdateCoche from './components/UpdateCoche'


export default class Router extends Component {
  render() {
    function DetallesCoche(){
        let idCoche= useParams();
        return <DetailsCoches idCoche={idCoche.idCoche}/>;
    }
    function UpdateElement() {
     let{id, marca, modelo,conductor} = useParams();
        return <UpdateCoche id={id} marca={marca} modelo={modelo} conductor={conductor} />; 
    }
    return (
      <BrowserRouter>
      <MenuCoches/>
      <Routes>
        
        <Route exact path='/' element={<HomeCoches/>} />
        <Route exact path='/create' element={<CreateCoche/>} />
        <Route exact path='/details/:idCoche'  element={<DetallesCoche/>} />
        <Route exact path='/update/:id/:marca/:modelo/:conductor' element={<UpdateElement/>} />
      
      
      
        </Routes>
      </BrowserRouter>
    )
  }
}
