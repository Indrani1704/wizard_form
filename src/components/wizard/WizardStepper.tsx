import { Stepper, Step, StepLabel } from "@mui/material"

const steps = ["Personal Info","Address","Review"]

export default function WizardStepper({step}:{step:number}){

return(

<Stepper activeStep={step-1}>

{steps.map((s)=>(
<Step key={s}>
<StepLabel>{s}</StepLabel>
</Step>
))}

</Stepper>

)
}