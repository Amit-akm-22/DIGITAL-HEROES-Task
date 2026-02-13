import { Card, CardContent, CardHeader, CardTitle } from './Card';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatsCard = ({ title, value, description, icon: Icon, trend }) => {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    {title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground pt-1 flex items-center">
                    {trend > 0 ? (
                        <span className="text-green-500 flex items-center mr-1">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            +{trend}%
                        </span>
                    ) : (
                        <span className="text-red-500 flex items-center mr-1">
                            <ArrowDownRight className="h-3 w-3 mr-1" />
                            {trend}%
                        </span>
                    )}
                    {description}
                </p>
            </CardContent>
        </Card>
    )
}

export default StatsCard
