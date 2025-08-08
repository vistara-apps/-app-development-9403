import React, { createContext, useContext, useState } from 'react'

const WorkspaceContext = createContext(undefined)

export function WorkspaceProvider({ children }) {
  const [workspaces] = useState([
    {
      id: 'ws_1',
      name: 'Battery Materials Lab',
      ownerId: '1',
      visibility: 'private'
    },
    {
      id: 'ws_2',
      name: 'Semiconductor Research',
      ownerId: '1',
      visibility: 'public'
    }
  ])
  
  const [currentWorkspace, setCurrentWorkspace] = useState(workspaces[0])

  return (
    <WorkspaceContext.Provider value={{ currentWorkspace, workspaces, setCurrentWorkspace }}>
      {children}
    </WorkspaceContext.Provider>
  )
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider')
  }
  return context
}