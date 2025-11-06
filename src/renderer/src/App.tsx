import { BugReportForm } from '@renderer/components/form'

function App(): React.JSX.Element {
  // const ipcHandle = (): void => window.electron.ipcRenderer.send('ping')

  return (
    <>
      <h1>Product Management</h1>
      <BugReportForm />
    </>
  )
}

export default App
