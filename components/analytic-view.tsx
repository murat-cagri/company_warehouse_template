"use client"
import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Tooltip, TooltipTrigger, TooltipContent,} from '@/components/ui/tooltip'
import { ArrowUpRight } from 'lucide-react'

type Timeframe = 'week' | 'month' | 'quarter' | 'year'

export interface HeatmapData {
    label: string
    sublabel: string
    value: number
    xIndex: number
    yIndex: number
}

export interface RawAnalyticsData {
    timeframe: Timeframe
    data: { label: string; sublabel: string; value: number }[]
}

interface Stats { min: number; max: number; avg: number }
interface HeatmapCellProps { data: HeatmapData; min: number; max: number }
interface AnalyticsCardProps {
    data: Partial<Record<Timeframe, RawAnalyticsData>>
    title?: string
}

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const generateTimeframeConfig = () => {
    const now = new Date()
    const m = now.getMonth()
    const y = now.getFullYear()
    const q = Math.floor(m / 3) + 1

    const last7Months = Array.from({ length: 7 }, (_, i) => monthNames[(m - 6 + i + 12) % 12])
    const last7Quarters = Array.from({ length: 7 }, (_, i) => {
        const offset = q - 1 - 6 + i
        const year = y + Math.floor(offset / 4)
        const quarter = ((offset % 4) + 4) % 4 + 1
        return `Q${quarter} ${year}`
    })
    const last7Years = Array.from({ length: 7 }, (_, i) => String(y - 6 + i))

    return {
        week: { xLabels: Array.from({ length: 11 }, (_, i) => `${8 + i}:00`), yLabels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
        month: { xLabels: ['Week 1','Week 2','Week 3','Week 4'], yLabels: last7Months },
        quarter: { xLabels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'], yLabels: last7Quarters },
        year: { xLabels: ['Q1','Q2','Q3','Q4'], yLabels: last7Years }
    }
}

const timeframeConfig = generateTimeframeConfig()

export const processHeatmapData = (raw: RawAnalyticsData): HeatmapData[] => {
    const { xLabels, yLabels } = timeframeConfig[raw.timeframe]
    const map = new Map(raw.data.map(item => [`${item.label}-${item.sublabel}`, item.value]))
    return yLabels.flatMap((y, yi) =>
        xLabels.map((x, xi) => ({ label: y, sublabel: x, xIndex: xi, yIndex: yi, value: map.get(`${y}-${x}`) ?? 0 }))
    )
}

export const calculateStats = (data: HeatmapData[]): Stats => {
    const values = data.map(d => d.value)
    const min = Math.min(...values)
    const max = Math.max(...values)
    const avg = Math.floor(values.reduce((a, b) => a + b, 0) / values.length)
    return { min, max, avg }
}

const HeatmapCell = ({ data, min, max }: HeatmapCellProps) => {
    const intensity = max === min ? 0 : (data.value - min) / (max - min)
    const cls = intensity < 0.2 ? 'bg-muted hover:bg-muted/80'
        : intensity < 0.4 ? 'bg-accent hover:bg-accent/80'
            : intensity < 0.6 ? 'bg-primary/30 hover:bg-primary/40'
                : intensity < 0.8 ? 'bg-primary/60 hover:bg-primary/70'
                    : 'bg-primary hover:bg-primary/90'

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <div
                    className={`w-full h-8 rounded-md cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md border border-border ${cls}`}
                />
            </TooltipTrigger>
            <TooltipContent side="top" align="center">
                <div className="text-sm font-medium">{data.label}</div>
                <div className="text-xs text-muted-foreground">{data.sublabel}</div>
                <div className="mt-1 text-sm">Value: <strong>{data.value}</strong></div>
            </TooltipContent>
        </Tooltip>
    )
}

function AnalyticsCard({ data = {}, title = 'Analytics View' }: AnalyticsCardProps) {
    const [tab, setTab] = useState<Timeframe>('week')
    const available = (['week','month','quarter','year'] as Timeframe[]).filter(t => data[t])

    const cells = useMemo(() => data[tab] ? processHeatmapData(data[tab]!) : [], [data, tab])
    const { min, max, avg } = useMemo(() => calculateStats(cells), [cells])
    const { xLabels, yLabels } = timeframeConfig[tab]

    return (
        <Card className="bg-foreground/5">
            <Tabs value={tab} onValueChange={(v: string) => setTab(v as Timeframe)} className="w-full p-0">
                <TabsContent value={tab} className="space-y-3">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="font-medium text-xl text-foreground">
                                {title}
                            </CardTitle>
                            {available.length > 1 && (
                                <TabsList className="grid w-3/5 max-w-md grid-cols-4 items-center">
                                    {available.map(v => <TabsTrigger key={v} value={v} className="text-sm">{v.charAt(0).toUpperCase() + v.slice(1)}</TabsTrigger>)}
                                </TabsList>
                            )}
                            <div className="flex border-1 p-1 border-background shadow-xs rounded-full items-center justify-center max-w-min">
                                <ArrowUpRight className="cursor-pointer size-6" strokeWidth={2}/>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-3 gap-4">
                            <div><div className="text-4xl font-bold text-foreground">{min}</div><div className="text-sm text-muted-foreground">Minimum</div></div>
                            <div><div className="text-4xl font-bold text-foreground">{avg}</div><div className="text-sm text-muted-foreground">Average</div></div>
                            <div><div className="text-4xl font-bold text-foreground">{max}</div><div className="text-sm text-muted-foreground">Maximum</div></div>
                        </div>
                        <div className="space-y-1">
                            <div className="flex items-center"><div className="w-16"/><div className="flex-1 flex justify-between items-center text-xs text-muted-foreground px-2"><span>{xLabels[0]}</span><span className="ml-auto">{xLabels[xLabels.length-1]}</span></div></div>
                            <div className="space-y-1">
                                {yLabels.map(y => (
                                    <div key={y} className="flex items-center gap-2">
                                        <div className="w-14 text-sm text-muted-foreground">{y}</div>
                                        <div className="flex-1 grid gap-1" style={{ gridTemplateColumns: `repeat(${xLabels.length}, minmax(0,1fr))` }}>
                                            {xLabels.map(x => {
                                                const cell = cells.find(d => d.label===y && d.sublabel===x)
                                                return cell ? <HeatmapCell key={`${y}-${x}`} data={cell} min={min} max={max}/> : <div key={`${y}-${x}`} className="w-full h-8 bg-muted/50 rounded-md"/>
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </TabsContent>
            </Tabs>
        </Card>
    )
}

export {AnalyticsCard}