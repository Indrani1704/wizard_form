import { useEffect } from "react"
import { saveWizard } from "../utils/storage"

export default function useAutosave(state:any) {

  useEffect(()=>{

    const timer = setTimeout(()=>{

      saveWizard(state)

    },500)

    return ()=>clearTimeout(timer)

  },[state])
}