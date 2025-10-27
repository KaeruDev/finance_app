import { Header } from "../../../components/Header"
import { useSelector} from "react-redux"
import type { AppStore } from "../../../redux/store"


function Dashboard() {
  const useState = useSelector((store: AppStore) => store.user);
  return (
    <div>
      <Header userName = {useState.name}/>
      <h1>Dashboard - Área Administrativa</h1>
    </div>
  )
}
export default Dashboard