import { useDispatch, useSelector } from 'react-redux'

import { Stack } from '@mui/material'
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternateOutlined'

import { projectActions, selectSelectedProject } from '../../../store/projectSlice.js'
import { storeImage } from '../../../shared/utils/indexedDBUtils.js'

import ImageView from '../../../shared/components/ImageView.jsx'
import FileInput from '../../../shared/components/FileInput.jsx'

export default function SourcesPage() {

  const dispatch = useDispatch()
  const currentProject = useSelector(selectSelectedProject)

  async function fileSelected(file) {
    const id = await storeImage(file)
    dispatch(projectActions.fileAdded(id))
  }

  return (
    <Stack spacing={3}>
      <div>
        <FileInput
          title="Add New File"
          accept="image/*"
          startIcon={<AddPhotoAlternateIcon />}
          handler={fileSelected}
        />
      </div>
      <ImageView imageIdsOrUrls={currentProject.files ?? []} />
    </Stack>
  )
}
