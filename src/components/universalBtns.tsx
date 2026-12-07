import { ChevronDown, ChevronUpIcon } from "lucide-react";
import { useRef, useState, type ReactNode } from "react"
import { twMerge } from "tailwind-merge"


type defaultProps = {
    icon?: ReactNode;
    text?: string;
    panel?: string;
    panelset?: string;
    panelMerge?: boolean;
    oclass?: string;
    nclass?: string;
    iconClass?: string;
    textClass?: string;

    clicked: () => void;
}
type Option = { id:number, label:string, color:string }

type selectProps = {
    oclass?: string
    name?: string
    color: string
    options: Option[]
    selectedIds?: number[]
    children?: React.ReactNode
    
    onClear: () => void
    onSelect: (option: Option) => void
    clicked?: () => void
}
type dateProps = {
    oclass?: string
    name: string
    value?: string
    onChange?: (date: string) => void
    onSelect?: () => void
}

export function UniversalCom({icon, text, panel, panelset, panelMerge, oclass, nclass, iconClass, textClass, clicked}: defaultProps) {

    
    return (
        <div className={twMerge(`flex items-center ${panelset === "left" && `${panel ? "justify-end h-fit w-full" : "selfcentered h-fit w-fit"}`} ${panelset === "right" && `${panel ? "h-fit w-full items-center justify-start" : "w-fit h-fit"}`} `, oclass)}>
            {text !== undefined && (
                    panelMerge === true && (
                        panel ? (
                            <div className={twMerge(`centered h-6 w-fit`, textClass)} >{text}</div>
                        ) : (
                            <div></div>
                        )
                    )
                )}
            <div className={twMerge(`h-8 w-8 centered highlightTwo cursor-pointer bg-surface rounded-lg ${panel && 'mr-2'}`, nclass)} onClick={clicked}>
                
                {icon !== undefined &&
                    <div className={twMerge(`centered h-6 w-6 [&>svg]:stroke-1 [&>svg]:text-gray`, iconClass)}>
                    {icon}
                    </div>}
                {text !== undefined && (
                    panelMerge === false && <div className={twMerge(`centered h-6 w-fit`, textClass)} >{text}</div>
                )}
            </div>
        </div>
    )
}
export function UniversalSel({oclass, name, color, options, selectedIds, children, onClear, onSelect, clicked}: selectProps) {
    const [openSel, setOpen] = useState(false)
   const selected = options.filter(o => selectedIds?.includes(o.id))
   
    return (
    <div className="relative">
        <div className="absolute bg-default rounded w-fit h-3.5 bottom-5 left-1 centered">
            <span className="text-[0.600em] text-gray-500">{name}</span>
        </div>
        <div className={twMerge(`w-fit h-7 bg-default rounded-lg border border-stroke cursor-pointer flex flex-row`, oclass)} >
            {selected.length === 0 ? (
                <div className="centered" >
            <span className="text-xs mb-0.5 w-fit ml-1 mr-1">---</span> <div className={`h-4 w-4 rounded border border-stroke mr-0.5 `} style={{backgroundColor: color}} />
            </div>)
             : (selected.map(s => (
            <div className="centered" key={s.id}>
            <span className="text-xs mb-0.5 w-fit ml-1 mr-1">{s.label}</span> <div className={`h-4 w-4 rounded border border-stroke mr-0.5 `} style={{backgroundColor: s.color}} />
            </div>
            ))) }
            
            <div className=" centered">
                {openSel ? <UniversalCom icon={<ChevronUpIcon />} iconClass="w-4 h-4" oclass={"border borderLeft"} nclass="bg-default h-4 w-4" clicked={() => {setOpen(false)}} /> : <UniversalCom icon={<ChevronDown />} iconClass="w-4 h-4" oclass={"border borderLeft"} nclass="bg-default h-4 w-4" clicked={() => setOpen(true)} />}
            </div>
        </div>
        
        <div className="absolute w-max top-full left-1">
            {openSel && (
            <div className="min-w-25 bg-default rounded border border-stroke cursor-pointer mt-1">
                {options.map(option => (
                    <div key={option.id} className="h-7 w-full border border-stroke borderTop flex justify-between cursor-pointer" onClick={() => {onSelect(option)}}>
                        <div className="flex items-center w-fit"><span className="text-xs ml-1 w-fit">{option.label}</span></div> <div className="flex items-center justify-end"><div className={`h-4 w-4 rounded border border-stroke mr-1 `} style={{backgroundColor: option.color}}></div></div>
                    </div>
                ))}

                <div className=" h-5 border border-stroke borderTop flex justify-between cursor-pointer" >
                    <span onClick={onClear} className="text-xs w-full centered">Clear</span>
                    <span onClick={clicked} className="text-xs border borderLeft w-full centered">Create</span>
                </div>
            </div>
            )}
            {children}
        </div>
    </div>
    )
}
export function UniversalDate({oclass, name, value, onChange, onSelect}: dateProps) {

    const inputRef = useRef<HTMLInputElement>(null)



    return (
    <div className="relative">
        <div className="absolute bg-default rounded w-fit h-3.5 bottom-5 left-1 centered">
            <span className="text-[0.600em] text-gray-500">{name}</span>
        </div>
      <div>
        <div className={twMerge(`w-fit h-7 bg-default rounded-lg border border-stroke cursor-pointer flex flex-row`, oclass)}>
            <div className=" centered">
                <input type="date" className="ml-1 text-xs [&::-webkit-calendar-picker-indicator]:hidden" ref={inputRef} value={value} onChange={(e) => {onChange(e.target.value), onSelect}}/> <UniversalCom icon={<ChevronDown />} oclass={"border borderLeft"}  iconClass="w-4 h-4" nclass="bg-default h-4 w-4" clicked={() =>  inputRef.current?.showPicker()}/>
            </div>
        </div>
      </div>
      <div className="absolute w-max top-full left-1">
        
      </div>
    </div>  
    )
}
                  