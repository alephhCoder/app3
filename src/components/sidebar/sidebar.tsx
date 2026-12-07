import { ChevronRight, PanelLeft } from "lucide-react";
import { UniversalCom } from "../universalBtns";
import { twMerge } from "tailwind-merge";
import { differenceInCalendarDays, parseISO, isToday, isPast, isFuture, isYesterday, isTomorrow } from "date-fns";
import type { ListProps } from "../types";
  type SidebarProps = {
    panel: boolean | string
    list: ListProps[]
    activeDue: string
    setpanel: (value: boolean) => void
    setActiveDue: (value: string | undefined | null) => void
  }
export function Sidebar({panel, setpanel, list, setActiveDue, activeDue}: SidebarProps) {
        console.log(activeDue)
        const sign = list.filter(task => task.check === true).length
        const unsign = list.length - sign
        const total = list.length

       const anytime = list.filter(l => !l.dueDate).length
       const today = list.filter(l => isToday(parseISO(l.dueDate))).length
       const overdue = list.filter(l => isYesterday(parseISO(l.dueDate))).length
       const later = list.filter(l => isTomorrow(parseISO(l.dueDate))).length
    
    return (
        <>
        <UniversalCom clicked={() => setpanel(!panel)} panelset="left" panel={panel} panelMerge={true} icon={<PanelLeft />} text="AllApps!" oclass={`${panel && 'gap-20'}`} />
        <div className={twMerge(`flex items-start justify-evenly relative animationOne`, panel ? 'w-[min(12.25rem,70vw)]' : 'w-12.5')}>
            {panel ? (<><div className={`centered border border-stroke rounded-lg h-8 w-20`}>
                <div className="absolute bg-default rounded w-fit h-3.5 bottom-10 centered">
                    <span className="text-[0.600em] text-gray-500">Assigned</span>
                </div> 
                <div className="border rounded border-stroke w-6 h-4 mt-1 centered text-xs">{sign}</div>
            </div>
            <div className="centered border border-stroke rounded-lg w-20 h-8">
                <div className="absolute bg-default rounded w-fit h-3.5 bottom-10 centered">
                    <span className="text-[0.600em] text-gray-500">Unassigned</span>
                </div> 
                <div className="border rounded border-stroke w-6 h-4 mt-1 centered text-xs">{unsign}</div>

            </div> </>) : (
            <div className={twMerge(`centered  border rounded-lg border-stroke w-10 h-8`)}>
                <div className="absolute bg-default rounded w-fit h-3.5 bottom-10 centered">
                    <span className="text-[0.600em] text-gray-500">Total</span>
                </div>
                <div className="border rounded border-stroke w-6 h-4 mt-1 centered text-xs">{total}</div>
            </div> )}
        </div> 
        <div className={twMerge(`flex justify-start flex-col items-center`, panel ? 'w-[min(12.25rem,70vw)]' : 'w-12.5')}>
            <div className="w-[70%] h-1 border borderTop border-stroke"/>

            <div className={twMerge(`w-full flex flex-row animationOne cursor-pointer highlightTwo h-5 ` , panel ? 'text-[0.7rem] pl-3 items-center justify-start' : 'text-[0.6rem] centered')}
            onClick={() => setActiveDue(activeDue === "later" ? null : "later")}>
                <span className={twMerge(` text-gray-800`)}>Later</span>
                {panel && (<div className="flex ml-auto mr-2"><div className="">{later}</div>
                            <div className={twMerge(`w-4 h-4 centered [&>svg]:stroke-1 [&>svg]:text-gray `)}><ChevronRight /></div>
                           </div>)}
            </div>
            <div className={twMerge(`w-full flex flex-row animationOne cursor-pointer highlightTwo h-5 ` , panel ? 'text-[0.7rem] pl-3 items-center justify-start' : 'text-[0.6rem] centered')}
            onClick={() => setActiveDue(activeDue === "today" ? null : "today")}>
                <span className={twMerge(` text-gray-800` )}>Today</span>
                {panel && (<div className="flex ml-auto mr-2"><div className="">{today}</div>
                            <div className={twMerge(`w-4 h-4 centered [&>svg]:stroke-1 [&>svg]:text-gray `)}><ChevronRight /></div>
                           </div>)}
            </div>
            <div className={twMerge(`w-full flex flex-row animationOne cursor-pointer highlightTwo h-5 ` , panel ? 'text-[0.7rem] pl-3 items-center justify-start' : 'text-[0.6rem] centered')}
            onClick={() => setActiveDue(activeDue === "overdue" ? null : "overdue")}>
                <span className={twMerge(` text-gray-800`)}>Overdue</span>
                {panel && (<div className="flex ml-auto mr-2"><div className="">{overdue}</div>
                            <div className={twMerge(`w-4 h-4 centered [&>svg]:stroke-1 [&>svg]:text-gray `)}><ChevronRight /></div>
                           </div>)}
            </div>
            <div className={twMerge(`w-full flex flex-row  animationOne cursor-pointer highlightTwo h-5 ` , panel ? 'text-[0.7rem] pl-3 items-center justify-start' : 'text-[0.6rem] centered')}
            onClick={() => setActiveDue(activeDue === undefined ? null : undefined)}>
                <span className={twMerge(` text-gray-800`)}>Any time</span>
                {panel && (<div className="flex ml-auto mr-2"><div className="">{anytime}</div>
                            <div className={twMerge(`w-4 h-4 centered [&>svg]:stroke-1 [&>svg]:text-gray `)}><ChevronRight /></div>
                           </div>)}
            </div>

        </div>
        <div className={twMerge(`flex justify-center`, panel ? 'w-[min(12.25rem,70vw)]' : 'w-12.5')}>
            <div className="w-[70%] h-1 border borderTop border-stroke"/>
        </div>
        <div className={twMerge(`flex justify-center`, panel ? 'w-[min(12.25rem,70vw)]' : 'w-12.5')}>
            <div className="w-[70%] h-1 border borderTop border-stroke"/>

        </div>
        
        </>
    )
}