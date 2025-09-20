import { useState, useEffect, useMemo } from "react"
import { useAllProjectsQuery } from "@/services/apis/projectsSlice"
import { DropDownItem } from "@/navigation/types"

export interface Project {
  _id: string
  name: string
}

export const usePaginatedProjects = (enabled: boolean = true) => {
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [projects, setProjects] = useState<Project[]>([])

  const { data: projectsRes, isFetching, isLoading, refetch } = useAllProjectsQuery(
    { page, limit: 10 },
    {
      refetchOnMountOrArgChange: true,
      skip: !enabled,
    }
  )

  useEffect(() => {
    if (!projectsRes?.data) return

    setTotalPages(projectsRes.pagination?.totalPages || 1)

    setProjects((prev) =>
      page === 1
        ? projectsRes.data
        : [
          ...prev,
          ...projectsRes.data.filter(
            (p: Project) => !prev.some((existing) => existing._id === p._id)
          ),
        ]
    )
  }, [projectsRes, page])

  const projectList: DropDownItem[] = useMemo(
    () => projects.map((p) => ({ _id: p._id, name: p.name })),
    [projects]
  )

  return {
    page,
    setPage,
    totalPages,
    projects,
    projectList,
    isFetching,
    isLoading,
    refetch,
  }
}