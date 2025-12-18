sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.dp.smarttablecrud.controller.Products", {
        onInit() {
            this.oModel = new sap.ui.model.odata.ODataModel("/V2/(S(p0a2x203ign3r3a2il2u1hgq))/OData/OData.svc/");
            this.getView().setModel(this.oModel);
        }
    });
});