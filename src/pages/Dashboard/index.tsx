import Box from "../../components/box"
import SideBar from "../../components/sideBar"
import { FcSalesPerformance } from "react-icons/fc";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { MdPayment } from "react-icons/md";
import { BsGraphUpArrow } from "react-icons/bs";
import MyGraph from "../../components/chart";

const Dashboard = () => {
  return (
    <div className="pt-20 flex flex-row">
      <SideBar/>
      <div className="p-5">
        <h1 className="font-semibold text-4xl">Dashboard</h1>
        <div className="flex gap-7 pt-8">
            <Box icons={<FcSalesPerformance size={24}/>} title="Total Sales" text="50% increase from last month" amount="652,350" classname="rounded-lg bg-orange-100 p-2"/>
            <Box icons={<AiOutlineShoppingCart color="white" size={24}/>} title="Total Purchase" text="30% decrease from last month" amount="54,300" classname="rounded-lg bg-blue-500 p-2"/>
            <Box icons={<MdPayment color="white" size={24}/>} title="Total Paid" text="30% decrease from last month" amount="54,300" classname="rounded-lg bg-purple-900 p-2"/>
            <Box icons={<BsGraphUpArrow color="white" size={24}/>} title="Profits" text="30% decrease from last month" amount="954,300" classname="rounded-lg bg-purple-500 p-2"/>
        </div>
        <div className="pt-8">
            <h1 className="font-semibold text-xl pb-2">Annual Report</h1>
            <MyGraph/>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
