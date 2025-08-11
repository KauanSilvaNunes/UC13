import logo from "../assets/loginIMG.jpg"
import Button from '../components/Button'
import { TextField } from '../components/TextField'

const PageLogin = () => {
  return (
    <div className='conteiner'>
      <img src={logo} className='imgLogo' alt="" />
      <TextField tipo={"text"} placeholder={"Login"}/>
      <TextField tipo={"password"} placeholder={"Password"}/>
      <Button titulo={"Entrar"}/>
    </div>
  )
}

export default PageLogin