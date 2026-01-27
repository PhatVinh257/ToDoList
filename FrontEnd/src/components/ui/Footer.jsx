import React from 'react'

const Footer = ({completedTasksCount =0, activeTasksCount=0 }) => {
  return (
    <>
      {completedTasksCount + activeTasksCount > 0 && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {
              completedTasksCount > 0 && (
                <>
                  WoW 🎉 You have completed {completedTasksCount} task{activeTasksCount >0 && `, còn ${activeTasksCount}`} nữa thôi!
                </>
              )
            }
            {completedTasksCount === 0 && activeTasksCount > 0 && (
              <>
                Hãy làm {activeTasksCount } nhiệm vụ nào
              </>
            )}
          </p>
        </div>
      )}
    </>
  )
}

export default Footer