/*
Copyright 2025 New Vector Ltd.
Copyright 2021 The Matrix.org Foundation C.I.C.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE files in the repository root for full details.
*/

import {TemplateView} from "../../general/TemplateView";
import {spinner} from "../../common.js";
import {Menu} from "../../general/Menu.js";
import {Popup} from "../../general/Popup.js";

export class UnknownRoomView extends TemplateView {
    render(t, vm) {
        return t.main({className: "RoomView UnknownRoomView middle"}, [
            t.div({className: "UnknownRoomView_header RoomHeader middle-header"}, [
                t.a({className: "button-utility close-middle", href: vm.closeUrl, title: vm.i18n`Cancel room join`}),
                t.div({className: "room-description"},[
                    t.h2(vm.i18n`Join room`),
                ]),
                t.button({
                    className: "button-utility room-options",
                    "aria-label":vm.i18n`Room options`,
                    onClick: evt => this._toggleOptionsMenu(evt,vm)
                })
            ]),
            t.div({className: "UnknownRoomView_body centered-column"}, [
                t.div({className: "UnknownRoomView_container"}, [
                    t.h2([
                        vm.i18n`You are currently not in ${vm.roomIdOrAlias}.`,
                    ]),
                    t.if(vm => vm.joinAllowed, t => t.div([
                        t.h3(vm.i18n`Want to join it?`),
                        t.button({
                            className: "button-action primary",
                            onClick: () => vm.join(),
                            disabled: vm => vm.busy,
                        }, vm.i18n`Join room`),
                    ])),
                    t.if(vm => vm.checkingPreviewCapability, t => t.div({className: "checkingPreviewCapability"}, [
                        spinner(t),
                        t.p(vm.i18n`Checking preview capability...`)
                    ])),
                    t.if(vm => vm.error, t => t.p({className: "error"}, vm.error))
                ])
            ])
        ]);
    }

    _toggleOptionsMenu(evt,vm) {
        if (super._optionsPopup && super._optionsPopup.isOpen) {
            super._optionsPopup.close();
        } else {
            const optionsPopup = new Popup(new Menu([
                Menu.option(vm.i18n`Settings`, () => vm.navigation.push("settings"))
            ]));
            optionsPopup.trackInTemplateView(this);
            optionsPopup.showRelativeTo(evt.target, 10);
            super._optionsPopup = optionsPopup;
        }
    }
}
