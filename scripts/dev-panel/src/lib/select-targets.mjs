import { readFileSync, writeFileSync } from 'node:fs'

export const loadLastSelection = (selectionFilePath) => {
    try {
        const selectionData = JSON.parse(readFileSync(selectionFilePath, 'utf-8'))
        if (!Array.isArray(selectionData?.packageNames)) return []
        return selectionData.packageNames.filter((packageName) => typeof packageName === 'string')
    } catch {
        return []
    }
}

export const saveLastSelection = (selectionFilePath, selectedPackageNames) => {
    writeFileSync(
        selectionFilePath,
        `${JSON.stringify({ packageNames: selectedPackageNames }, null, 4)}\n`,
        'utf-8',
    )
}
