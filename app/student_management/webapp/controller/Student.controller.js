sap.ui.define([
    "sap/ui/core/mvc/Controller", 'sap/m/MessageToast'
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("com.studentmanagement.studentmanagement.controller.Student", {
        onInit() {
        },
        // onCreate: function (evt) {
		// 	MessageToast.show(evt.getSource().getId() + " Pressed");
		// },

         async onCreate() {
            // create dialog lazily
            this.oDialog ??= await this.loadFragment({
                name: "com.studentmanagement.studentmanagement.view.createDialog"
            });
        
            this.oDialog.open();
        },

         async onSaveDialog() {
            var id = this.getView().byId("student_id").getValue();
            var firstName = this.getView().byId("student_firstName").getValue();
            var lastName = this.getView().byId("student_lastName").getValue();
            var email = this.getView().byId("student_email").getValue();
            var age = this.getView().byId("student_age").getValue();
            var createdAt = this.getView().byId("student_createAt").getValue();

            var payload = {
                ID: id,
                firstName: firstName,
                lastName: lastName,
                email: email,
                age: age,
                createdAt: createdAt
            };

               try {

                var oModel = this.getView().getModel();

                // create entity
                await oModel.bindList("/Students").create(payload);

                // refresh model
                oModel.refresh();

                MessageToast.show("Student created successfully");

                this.byId("createDialog").close();

            } catch (error) {

                console.error(error);

                MessageToast.show("Error creating student");
            }
        },

        onCloseDialog() {
			// note: We don't need to chain to the pDialog promise, since this event handler
			// is only called from within the loaded dialog itself.
			this.byId("createDialog").close();
		}
    });
});