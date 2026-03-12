import { WizardProvider } from "./context/WizardContext"
import WizardPage from "./components/pages/WizardPage"

function App(){

return(

<div className="min-h-screen bg-gray-100 p-10">

<WizardProvider>

<WizardPage/>

</WizardProvider>

</div>

)

}

export default App