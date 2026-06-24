import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'
import type { Activity } from '@/types'

interface ActivityFeedProps {
  activities: Activity[]
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-start gap-3">
          <Avatar className="h-8 w-8 mt-0.5">
            <AvatarFallback className="text-xs bg-muted">{getInitials(activity.user)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm">
              <span className="font-medium">{activity.user}</span>{' '}
              <span className="text-muted-foreground">{activity.action}</span>{' '}
              <span className="font-medium text-primary">{activity.target}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{activity.timestamp}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
