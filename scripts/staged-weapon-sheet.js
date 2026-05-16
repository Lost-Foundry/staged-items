export default class StagedItemSheet extends dnd5e.applications.item.ItemSheet5e {

        /** @override */
        static PARTS = {
            ...super.PARTS,
            staged: {
                template: "modules/staged-items/templates/staged-weapon-sheet.hbs",
                scrollable: [""]
            }
        }

        /** @override */
        static TABS = [
            ...super.TABS,
            { tab: "staged", label: "Staged"}
        ]
    }

Hooks.once("init", () => {
    console.log("Initializing Staged Item Sheet.");
    foundry.applications.apps.DocumentSheetConfig.registerSheet(Item, "staged-items", StagedItemSheet, {
        types: ["weapon", "tool"],
        makeDefault: false,
        label: "Staged Item"
    })
})