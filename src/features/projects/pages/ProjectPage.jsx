import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import { Button, IconButton, Stack } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import DeleteIcon from '@mui/icons-material/Delete'
import FileDownloadIcon from '@mui/icons-material/FileDownload'

import { defaultSettings } from '../../../config/index.js'
import {
  downloadProject,
  importProject,
  projectActions,
  selectProjects,
} from '../../../store/projectSlice.js'
import { deleteProjectImages } from '../../../shared/utils/indexedDBUtils.js'

import Grid from '../../../shared/components/Grid.jsx'
import NewProjectPopup from '../popups/NewProject.jsx'
import FileInput from '../../../shared/components/FileInput.jsx'

export default function ProjectPage() {

  const [popup, setPopup] = useState(false)

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const projects = useSelector(selectProjects)

  const tableSchema = [
    {
      name: 'Project Name',
      key: 'name',
    },
    {
      name: 'Number of Images',
      key: 'imagesCount',
      mapper: row => String(row.imagesCount),
    },
    {
      name: 'Actions',
      mapper: actionMapper,
    },
  ]

  function actionMapper(row) {
    return (
      <Stack direction="row">
        <IconButton title="Open this project" onClick={() => projectSelected(row.id)}>
          <ArrowForwardIcon />
        </IconButton>
        <IconButton title="Export this project" onClick={() => dispatch(downloadProject(row.id))}>
          <FileDownloadIcon />
        </IconButton>
        <IconButton title="Delete this project" onClick={() => deleteProject(row.id)}>
          <DeleteIcon />
        </IconButton>
      </Stack>
    )
  }

  async function deleteProject(projectId) {
    const projectToDelete = projects.find(project => project.id === projectId)

    await deleteProjectImages(projectToDelete)

    dispatch(projectActions.projectDeleted(projectId))
  }

  function projectSelected(id) {
    dispatch(projectActions.projectSelected(id))
    navigate('/sources')
  }

  function popupClosed(value) {
    setPopup(false)

    if (value) {
      const project = {
        id: Math.random().toString(16).slice(2),
        name: value,
        imagesCount: 0,
        settings: defaultSettings,
      }
      dispatch(projectActions.projectCreated(project))
    }
  }

  return (
    <>
      {popup && <NewProjectPopup onClose={popupClosed} />}
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Button variant="contained" onClick={() => setPopup(true)}>
          Create Project
        </Button>
        <FileInput
          title="Import Project"
          accept=".pixels"
          handler={file => dispatch(importProject(file))}
        />
      </Stack>
      <Grid
        schema={tableSchema}
        data={projects}
      />
    </>
  )
}
