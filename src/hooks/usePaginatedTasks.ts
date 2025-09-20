import { useState, useEffect, useMemo } from 'react'
import { DropDownTitleItem } from '@/navigation/types'
import { useAllTasksQuery } from '@/services/apis/taskSlice'

export const usePaginatedTasks = () => {
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [tasks, setTasks] = useState<any[]>([])

  const { data: taskRes, isFetching, isLoading, refetch } = useAllTasksQuery(
    { page, limit: 10 },
    { refetchOnMountOrArgChange: true }
  )

  useEffect(() => {
    if (!taskRes?.data) return

    setTotalPages(taskRes.pagination?.total || 1)
    setTasks(prev =>
      page === 1 ? taskRes.data : [...prev, ...taskRes.data]
    )
  }, [taskRes, page])

  const tasksList = useMemo(
    () => tasks.map((p: DropDownTitleItem) => ({ _id: p._id, name: p.title })),
    [tasks]
  )

  return {
    page,
    setPage,
    totalPages,
    tasks,
    tasksList,
    isFetching,
    isLoading,
    refetch,
  }
}
