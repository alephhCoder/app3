import type { DueBucket, DueTextProps, ListProps, Tags } from "../types";
import { useState, type ReactNode } from "react";
import { UniversalCom, UniversalDate, UniversalSel } from "../universalBtns";
import { StickyNoteCheck, Pencil, Trash } from "lucide-react";
import { HexColorPicker } from "react-colorful";
import { parseISO,differenceInCalendarDays } from "date-fns"
import { getDueBucket} from "../dueBuc"

 type MainbarProps = {
    tags: Tags[]
    createTag: (title: string, color: string) => number
    list: ListProps[]
    setList: ListProps[]

 }
export function Mainbar({createTag, tags, list, setList, activeDue}: MainbarProps) {
     
     const [editId, setEditId] = useState<number | null>(null)
     const [showOne, setShowOne] = useState(false)
     const [tagTitle, setTagTitle] = useState("")
     const [colorPop, setColorPop] = useState(false)
     const [tagColor, setTagColor] = useState("#fafafa")

     function addList() {
        const newId = Date.now()
        setList([...list, {id: newId, title: "", check: false, tagIds: [], dueDate: ""}])
        setEditId(newId)
     }
     function newTag() {
        setShowOne(!showOne)
     }
     function saveTag()  {
        createTag(tagTitle, tagColor)
        setShowOne(false)
        setColorPop(false)
        setTagColor("#fafafa")
        setTagTitle("")
     }
     function toggleTag(optionId: number, itemId: number) {
        setList(list.map(task => {
            if (task.id !== itemId) return task
            
            const newTagId = task.tagIds.includes(optionId) ?
            task.tagIds.filter(exist => exist !== optionId) :
            [...task.tagIds, optionId]

            return {...task, tagIds: newTagId}
     }))
     }
     function clearTag(itemId: number) {
        setList(list.map(task => {
            if (task.id !== itemId) return task

            return {...task, tagIds: []}
        }))
     }
     function toggleDate(dateValue: string, itemId: number) {
        setList(list.map(task => {
            if (task.id !== itemId) return task

            return {...task, dueDate: dateValue}
        }))
     }
     function toggleTitle(titleValue: string, itemId: number) {

 
        setList(list.map(task => {
            if (task.id !== itemId) return task
            return {...task, title: titleValue}
        }))
     }
     
     function toggleCheck(checkValue:boolean, itemId:number) {
        setList(list.map(task => {
            if (itemId !== task.id) return task
            return {...task, check: checkValue}
     }))
     }
     function delList(listid: number) {
        setList(list.filter(task => task.id !== listid))

     }
        
     const visibleList = activeDue === null ?
     list :
     list.filter(task =>  getDueBucket(task.dueDate) === activeDue)
    return (
        <>
        <div className="w-[clamp(224px,72.9vw,700px)]">
        {activeDue === null ? (
            editId === null ? (<UniversalCom clicked={() => addList()} text="Add New..." panelMerge={false} nclass="w-full p-6 border border-stroke" oclass="w-full mb-8 ml-2 mr-0"/>) : (<UniversalCom clicked={() => null} text="Add New..." panelMerge={false} nclass="w-full brightness-80 p-6 border border-stroke" oclass="w-full mb-8 ml-2 mr-0" />)
        )
        : (<div></div>)}


        {visibleList.map(item => (
            <div className="h-16 w-full centered border border-stroke borderBottom rounded-lg mb-2" key={item.id}>
            {editId === item.id ? (
                    <div className="grid grid-rows-2 w-full h-full">
                        <div className="flex items-center gap-2">
                            <input type="checkbox" disabled={true} checked={item.check} onChange={(e) => {toggleCheck(e.target.checked, item.id)}} className="w-4 h-4"/> <input placeholder="e.g work..." className="pb-0.5 focus:outline-none" value={item.title} onChange={e => toggleTitle(e.target.value, item.id)}/>
                            <UniversalCom icon={<Trash />} clicked={() => {setEditId(null), setShowOne(false), setColorPop(false), setTagColor("#fafafa")}} iconClass="w-4 h-4" nclass="w-5 h-5" oclass="ml-auto mr-2" />
                            <UniversalCom icon={<StickyNoteCheck />} clicked={() => { setShowOne(false), setColorPop(false), setTagColor("#fafafa"), delList(item.id), setEditId(null)}} iconClass="w-4 h-4" nclass="w-5 h-5" oclass="ml-auto mr-2" />
                        </div>
                        <div className="flex flex-row items-center gap-4">
                            <UniversalSel name="Tags" color="#808080" clicked={() => newTag()} oclass="" onSelect={option => {toggleTag(option.id, item.id)}} onClear={() => clearTag(item.id)} options={tags.map(t => ({id: t.id, label: t.title, color: t.color}) )} selectedIds={item.tagIds} >
                                <TagAdditionals showOne={showOne} colorPop={colorPop} tagTitle={tagTitle} setTagTitle={setTagTitle} tagColor={tagColor} setColorPop={setColorPop} saveTag={saveTag} setTagColor={setTagColor}/>
                                </UniversalSel>
                            <UniversalDate name={"Due Date"} value={item.dueDate ?? ""} onChange={date => {toggleDate(date, item.id)}}/>
                                

                        </div>
                    </div>
                ) : (
                    <div className="grid grid-rows-2 w-full h-full">
                        <div className="flex items-center gap-2">
                            
                            <input type="checkbox" checked={item.check} onChange={(e) => {toggleCheck(e.target.checked, item.id)}} className="w-4 h-4"/> <span>{item.title}</span>
                            <UniversalCom icon={<Pencil />} iconClass="w-4 h-4" nclass="w-5 h-5" oclass="ml-auto mr-2" clicked={() => setEditId(item.id)} />
                        </div>
                        <div className="flex flex-row items-center gap-4">
                            <TagAdditionalsSaved tagIds={item.tagIds} tags={tags}/>
                            <DueDate date={item.dueDate} />
                        </div>
                    </div>
                )
            }
            </div>
        ))}
        </div>
        
        </>
    )
}

function TagAdditionals({showOne, colorPop, tagTitle, setTagTitle, tagColor, setColorPop, saveTag, setTagColor}: {showOne: boolean, colorPop: boolean, tagTitle: string, setTagTitle: (value: string) => void, tagColor: string, setColorPop: (value: boolean) => void, saveTag: () => null, setTagColor: (value: string) => void}) {

        return (
            <>
                {showOne && (         
                    <div className="w-fit h-5 bg-default rounded border border-stroke cursor-pointer flex flex-row items-center">
                        <input placeholder="Tag title..." className="pb-1 pl-1 text-xs centered w-20 " value={tagTitle} onChange={(e) => setTagTitle(e.target.value)}/>
                        <div className={`h-4 w-4 rounded border border-stroke mr-0.5 ml-1 `} style={{backgroundColor: tagColor}} onClick={() => setColorPop(!colorPop)} />                                
                        <UniversalCom icon={<StickyNoteCheck />} clicked={() => {saveTag()}} iconClass="w-4 h-4" nclass="w-4 h-4" oclass="ml-1 mr-0.5" />
                    </div>)}
                {colorPop && (
                    <HexColorPicker color={tagColor} onChange={setTagColor} style={{width: '120px', height: '120px', marginTop: '10px'}} />
                )}
            </>
        )
    }
function TagAdditionalsSaved({tagIds, tags}: { tagIds: number[], tags: Tags[]}) {
    
    const test = tags.filter(t => tagIds.includes(t.id))

    if (test.length === 0) return (
        <div className="flex flex-row gap-1 items-center border borderBottom pb-0.5">
            <div className="text-xs w-fit ">General</div>
        </div>
    )
    return (
        test.map(t => (
        <div className="flex flex-row gap-1 items-center border borderBottom pb-0.5">
            <div key={t.id} className="text-xs w-fit ">{t.title}</div>
            <div className={`h-4 w-4 rounded border border-stroke `} style={{backgroundColor: t.color}}></div>
        </div>
        ))
    )
}
function DueDate({date}: DueTextProps) {
    

    const dateString = parseISO(date)
    const dues = differenceInCalendarDays(dateString, new Date())
    const dateTranslate = dues
    const dateTranslateOverdue = dues * -1
    return (
        <div className="text-xs font-semibold mb-1">
            {dues < -1 ? (
                <span className="text-[#d04c4c]">Overdue {dateTranslateOverdue} days</span>
            ) : dues < 0 ? (
                <span>Overdue yesterday </span>
            ) : dues === 0 ? (
                <span className="text-[#e7a64b]">Due today</span>
            ) : dues === 1 ? (
                <span>Due tomorrow</span>
            ) : dues > 1 ? (
                <span className="text-gray-400">{dateTranslate} days left</span>
            ) : !dues && (
                <span>any time</span>
            )}
        </div>
    )
    
}