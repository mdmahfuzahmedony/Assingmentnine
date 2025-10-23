import { createBrowserRouter } from "react-router";
import MainRouter from "./MainRouter";
import Home from "./../Component/Home";
import Error from "./Error";
import AllToy from "../Component/AllToy";
import ToyDetails from "../Component/ToyDetails";
import Login from "./login";
import Register from "./Register";


export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <Error></Error>,
    Component:MainRouter,
    children:[
      {
        index:true,
        Component:Home
      },
      {
        path:"/home",
        Component:Home
      },
      {
        path:"/alltoy",
        Component:AllToy
      },
       {
        path:"/login",
        Component:Login
      },
      {
        path:"/register",
        Component:Register
      },
      {
        path:"/toys/:id",
        Component:ToyDetails
      },
     
    ]
    
  },
 
]);
