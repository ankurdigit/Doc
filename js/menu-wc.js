'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">digit-plus-life documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' : 'data-bs-target="#xs-components-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' :
                                            'id="xs-components-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' }>
                                            <li class="link">
                                                <a href="components/AppComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/LoginComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LoginComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SessionManagementComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SessionManagementComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#directives-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' : 'data-bs-target="#xs-directives-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' }>
                                        <span class="icon ion-md-code-working"></span>
                                        <span>Directives</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="directives-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' :
                                        'id="xs-directives-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' }>
                                        <li class="link">
                                            <a href="directives/ApplyTabIndexesDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ApplyTabIndexesDirective</a>
                                        </li>
                                    </ul>
                                </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' : 'data-bs-target="#xs-injectables-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' :
                                        'id="xs-injectables-links-module-AppModule-2c7fd996dd1fa5e123a6b7ec7a92fcd5e7e19f885af446a5c5b44310cdadcc5f0505e2e1c221c4f33f7f988d7785f1809118c1287948ae01b905f27e7f8dde90"' }>
                                        <li class="link">
                                            <a href="injectables/CommonserviceService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CommonserviceService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/LoaderService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LoaderService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/NumberConstants.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NumberConstants</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/RetaillifeConstants.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RetaillifeConstants</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SharedserviceService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SharedserviceService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AppRoutingModule.html" data-type="entity-link" >AppRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/RenewalModule.html" data-type="entity-link" >RenewalModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-RenewalModule-b3b537df2be2f22b99397dedb1eb4a10a8306aff5973d18c7df71133925fecc275eeea1fa4a264768337ef322e0bbcd8e0d96360b71e691108f851154cc90732"' : 'data-bs-target="#xs-components-links-module-RenewalModule-b3b537df2be2f22b99397dedb1eb4a10a8306aff5973d18c7df71133925fecc275eeea1fa4a264768337ef322e0bbcd8e0d96360b71e691108f851154cc90732"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-RenewalModule-b3b537df2be2f22b99397dedb1eb4a10a8306aff5973d18c7df71133925fecc275eeea1fa4a264768337ef322e0bbcd8e0d96360b71e691108f851154cc90732"' :
                                            'id="xs-components-links-module-RenewalModule-b3b537df2be2f22b99397dedb1eb4a10a8306aff5973d18c7df71133925fecc275eeea1fa4a264768337ef322e0bbcd8e0d96360b71e691108f851154cc90732"' }>
                                            <li class="link">
                                                <a href="components/NewRenewalDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NewRenewalDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PolicyHistoryComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PolicyHistoryComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/RenewalDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RenewalDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ToasterNotificationComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ToasterNotificationComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TooltipCustomizedComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TooltipCustomizedComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/WaiveOffIntrestComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >WaiveOffIntrestComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/RenewalRoutingModule.html" data-type="entity-link" >RenewalRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/RetailEndorsementsModule.html" data-type="entity-link" >RetailEndorsementsModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/RetailLifeModule.html" data-type="entity-link" >RetailLifeModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' : 'data-bs-target="#xs-components-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' :
                                            'id="xs-components-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' }>
                                            <li class="link">
                                                <a href="components/AddOnsPopupComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AddOnsPopupComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/AgentsConfidentialityPopupComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AgentsConfidentialityPopupComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/AllQuotesComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AllQuotesComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ApprovalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ApprovalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/BankDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BankDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/BenefitIllustrationComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BenefitIllustrationComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/BiPdfConfirmationComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BiPdfConfirmationComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ChildEducationComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ChildEducationComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CombiLoginComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CombiLoginComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CombiMedicalQuestionComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CombiMedicalQuestionComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CombiNomineeDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CombiNomineeDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CombiOtpBottomsheetComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CombiOtpBottomsheetComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CombiPersonalDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CombiPersonalDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CombiProposalFormComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CombiProposalFormComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CombiSuccesspageComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CombiSuccesspageComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CompareWithMarketComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CompareWithMarketComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ComparisionComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ComparisionComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ConfirmModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ConfirmModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CustomerLoginComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CustomerLoginComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CustomizePlanComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CustomizePlanComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DeclinePopupComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DeclinePopupComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DetailedComparisionComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DetailedComparisionComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DifferentStyleComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DifferentStyleComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DirectHomeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DirectHomeComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DiscountPageComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DiscountPageComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DocumentUploadComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DocumentUploadComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DocviewComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DocviewComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DownloadBroacherBiComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DownloadBroacherBiComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/EditconfirmationComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EditconfirmationComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/EducationalDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EducationalDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/EinsuranceAccountdetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EinsuranceAccountdetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/EmployeeDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EmployeeDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/EndorsementsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EndorsementsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ErrorBottomSheetComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ErrorBottomSheetComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/FamilyDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FamilyDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/FamilyInsuranceDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FamilyInsuranceDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/FamilyMembersComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FamilyMembersComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/FaqComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FaqComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/FinancialDocumentComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FinancialDocumentComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/FooterComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FooterComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ForFemaleLivesComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ForFemaleLivesComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/FourtimeInvestmentComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FourtimeInvestmentComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/HeaderComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HeaderComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/HomeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HomeComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/InvestmentGoalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >InvestmentGoalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/KycDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >KycDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/LaphdetailsMobileviewComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LaphdetailsMobileviewComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MedicalQuestionsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MedicalQuestionsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MemberDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MemberDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MoreDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MoreDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MyRenewalDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MyRenewalDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MysavedPlanComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MysavedPlanComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/NewEndorsementComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NewEndorsementComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/NewNomineeDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NewNomineeDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/NomineeDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NomineeDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/NomineeDocumentUploadComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NomineeDocumentUploadComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/NriDocumentComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NriDocumentComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/OtherQuestionsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >OtherQuestionsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/OtpComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >OtpComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/OtpConfirmErrorbottomSheetComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >OtpConfirmErrorbottomSheetComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PaymentDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PaymentDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PaymentdoneDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PaymentdoneDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PayoutOptionComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PayoutOptionComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PendingDocumentComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PendingDocumentComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PersonalDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PersonalDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PersonalHabitsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PersonalHabitsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PlanModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PlanModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PlanPageComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PlanPageComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PolicyDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PolicyDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PopConfirmComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PopConfirmComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PopconfirmComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PopconfirmComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ProgressBarComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ProgressBarComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ProposalRedirectionPageComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ProposalRedirectionPageComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/QuickComparisionComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >QuickComparisionComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/QuickDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >QuickDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ReviewDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ReviewDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/RevisedBiPopupComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RevisedBiPopupComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SendPIVClinkComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SendPIVClinkComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SendProposalfromlinkComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SendProposalfromlinkComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SendpaymentlinkComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SendpaymentlinkComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SendproposalformComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SendproposalformComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ShareScreenComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ShareScreenComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/StepperHeaderComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >StepperHeaderComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SuccespageComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SuccespageComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SuitabilityModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SuitabilityModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ThankyouPageComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ThankyouPageComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ThreetimeInvestmentComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ThreetimeInvestmentComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/UpdatedPremiumComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UpdatedPremiumComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/VideoComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >VideoComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ViewDocsPopupComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ViewDocsPopupComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ViewJournyStatusComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ViewJournyStatusComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#directives-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' : 'data-bs-target="#xs-directives-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' }>
                                        <span class="icon ion-md-code-working"></span>
                                        <span>Directives</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="directives-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' :
                                        'id="xs-directives-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' }>
                                        <li class="link">
                                            <a href="directives/CustomValidationDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CustomValidationDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/DobDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DobDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/InvalidElmFocusDirectiveDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >InvalidElmFocusDirectiveDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/TitleCaseDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TitleCaseDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/TooltipDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TooltipDirective</a>
                                        </li>
                                    </ul>
                                </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' : 'data-bs-target="#xs-injectables-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' :
                                        'id="xs-injectables-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' }>
                                        <li class="link">
                                            <a href="injectables/ChangeDetectionService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ChangeDetectionService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/CombiSharedService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CombiSharedService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/NumberConstants.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NumberConstants</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/RetaillifeConstants.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RetaillifeConstants</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SharedserviceService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SharedserviceService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/ValidationService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ValidationService</a>
                                        </li>
                                    </ul>
                                </li>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#pipes-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' : 'data-bs-target="#xs-pipes-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' }>
                                            <span class="icon ion-md-add"></span>
                                            <span>Pipes</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="pipes-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' :
                                            'id="xs-pipes-links-module-RetailLifeModule-102c4bb62a36bf576b882b3f04b87dc28a8ff0ad3ba75fec93e54654fe8464f0b19f2b4c1dcba9a5ef5d929a9e9fa999c31956fd98d5d9dad688bf61ea78bb32"' }>
                                            <li class="link">
                                                <a href="pipes/NumberToWordPipe.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NumberToWordPipe</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/RetailLifeRoutingModule.html" data-type="entity-link" >RetailLifeRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/TermLifeModule.html" data-type="entity-link" >TermLifeModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-TermLifeModule-2d89262660f6d9791d14fe5a304efb2d22f7ac6ee3bba0bb879245a8e978fac2c0db680e9d7ee418ec40c3679407cad62ccdd61e07e79363497b9431ef38b39b"' : 'data-bs-target="#xs-components-links-module-TermLifeModule-2d89262660f6d9791d14fe5a304efb2d22f7ac6ee3bba0bb879245a8e978fac2c0db680e9d7ee418ec40c3679407cad62ccdd61e07e79363497b9431ef38b39b"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-TermLifeModule-2d89262660f6d9791d14fe5a304efb2d22f7ac6ee3bba0bb879245a8e978fac2c0db680e9d7ee418ec40c3679407cad62ccdd61e07e79363497b9431ef38b39b"' :
                                            'id="xs-components-links-module-TermLifeModule-2d89262660f6d9791d14fe5a304efb2d22f7ac6ee3bba0bb879245a8e978fac2c0db680e9d7ee418ec40c3679407cad62ccdd61e07e79363497b9431ef38b39b"' }>
                                            <li class="link">
                                                <a href="components/BasicDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BasicDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/GlowCalculatorComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GlowCalculatorComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PlanDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PlanDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SharePaymentLinkComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SharePaymentLinkComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ShareQuoteComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ShareQuoteComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SharedMemberDeatilsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SharedMemberDeatilsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SharedSuccessPageComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SharedSuccessPageComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TooltipComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TooltipComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#directives-links-module-TermLifeModule-2d89262660f6d9791d14fe5a304efb2d22f7ac6ee3bba0bb879245a8e978fac2c0db680e9d7ee418ec40c3679407cad62ccdd61e07e79363497b9431ef38b39b"' : 'data-bs-target="#xs-directives-links-module-TermLifeModule-2d89262660f6d9791d14fe5a304efb2d22f7ac6ee3bba0bb879245a8e978fac2c0db680e9d7ee418ec40c3679407cad62ccdd61e07e79363497b9431ef38b39b"' }>
                                        <span class="icon ion-md-code-working"></span>
                                        <span>Directives</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="directives-links-module-TermLifeModule-2d89262660f6d9791d14fe5a304efb2d22f7ac6ee3bba0bb879245a8e978fac2c0db680e9d7ee418ec40c3679407cad62ccdd61e07e79363497b9431ef38b39b"' :
                                        'id="xs-directives-links-module-TermLifeModule-2d89262660f6d9791d14fe5a304efb2d22f7ac6ee3bba0bb879245a8e978fac2c0db680e9d7ee418ec40c3679407cad62ccdd61e07e79363497b9431ef38b39b"' }>
                                        <li class="link">
                                            <a href="directives/TooltipDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TooltipDirective</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/UppercaseDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UppercaseDirective</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/TermLifePlusModule.html" data-type="entity-link" >TermLifePlusModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-TermLifePlusModule-d344a11fb492f9353890a8ee1cf65cd389198605f3e90187c5d77bb27a9cb263e79bc7bd93309dcbbc6d75394384347d5ab64614c72fb578ea7b572061949a98"' : 'data-bs-target="#xs-components-links-module-TermLifePlusModule-d344a11fb492f9353890a8ee1cf65cd389198605f3e90187c5d77bb27a9cb263e79bc7bd93309dcbbc6d75394384347d5ab64614c72fb578ea7b572061949a98"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-TermLifePlusModule-d344a11fb492f9353890a8ee1cf65cd389198605f3e90187c5d77bb27a9cb263e79bc7bd93309dcbbc6d75394384347d5ab64614c72fb578ea7b572061949a98"' :
                                            'id="xs-components-links-module-TermLifePlusModule-d344a11fb492f9353890a8ee1cf65cd389198605f3e90187c5d77bb27a9cb263e79bc7bd93309dcbbc6d75394384347d5ab64614c72fb578ea7b572061949a98"' }>
                                            <li class="link">
                                                <a href="components/GlowPlusCalculatorComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GlowPlusCalculatorComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PopupDescriptionOneComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PopupDescriptionOneComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PopupDescriptionThreeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PopupDescriptionThreeComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PopupDescriptionTwoComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PopupDescriptionTwoComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SharePaymentLinkComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SharePaymentLinkComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SharedMemberDetailsComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SharedMemberDetailsComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TermLifePlusSuccessPageComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TermLifePlusSuccessPageComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TooltipComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TooltipComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#directives-links-module-TermLifePlusModule-d344a11fb492f9353890a8ee1cf65cd389198605f3e90187c5d77bb27a9cb263e79bc7bd93309dcbbc6d75394384347d5ab64614c72fb578ea7b572061949a98"' : 'data-bs-target="#xs-directives-links-module-TermLifePlusModule-d344a11fb492f9353890a8ee1cf65cd389198605f3e90187c5d77bb27a9cb263e79bc7bd93309dcbbc6d75394384347d5ab64614c72fb578ea7b572061949a98"' }>
                                        <span class="icon ion-md-code-working"></span>
                                        <span>Directives</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="directives-links-module-TermLifePlusModule-d344a11fb492f9353890a8ee1cf65cd389198605f3e90187c5d77bb27a9cb263e79bc7bd93309dcbbc6d75394384347d5ab64614c72fb578ea7b572061949a98"' :
                                        'id="xs-directives-links-module-TermLifePlusModule-d344a11fb492f9353890a8ee1cf65cd389198605f3e90187c5d77bb27a9cb263e79bc7bd93309dcbbc6d75394384347d5ab64614c72fb578ea7b572061949a98"' }>
                                        <li class="link">
                                            <a href="directives/TooltipDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TooltipDirective</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/TermLifePlusRoutingModule.html" data-type="entity-link" >TermLifePlusRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/TermLifeRoutingModule.html" data-type="entity-link" >TermLifeRoutingModule</a>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#components-links"' :
                            'data-bs-target="#xs-components-links"' }>
                            <span class="icon ion-md-cog"></span>
                            <span>Components</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="components-links"' : 'id="xs-components-links"' }>
                            <li class="link">
                                <a href="components/BasicDetailsComponent-1.html" data-type="entity-link" >BasicDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/BasicDetailsComponent-2.html" data-type="entity-link" >BasicDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DghPageComponent.html" data-type="entity-link" >DghPageComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/DispatchDetailsPopupComponent.html" data-type="entity-link" >DispatchDetailsPopupComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EmptyRouteComponent.html" data-type="entity-link" >EmptyRouteComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PlanDetailsComponent-1.html" data-type="entity-link" >PlanDetailsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SharePaymentLinkComponent-1.html" data-type="entity-link" >SharePaymentLinkComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ShareQuoteComponent-1.html" data-type="entity-link" >ShareQuoteComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToasterNotificationComponent-1.html" data-type="entity-link" >ToasterNotificationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToasterNotificationComponent-2.html" data-type="entity-link" >ToasterNotificationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ToasterNotificationComponent-3.html" data-type="entity-link" >ToasterNotificationComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TooltipComponent-1.html" data-type="entity-link" >TooltipComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TooltipComponent-2.html" data-type="entity-link" >TooltipComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/TooltipCustomizedComponent-1.html" data-type="entity-link" >TooltipCustomizedComponent</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#directives-links"' :
                                'data-bs-target="#xs-directives-links"' }>
                                <span class="icon ion-md-code-working"></span>
                                <span>Directives</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="directives-links"' : 'id="xs-directives-links"' }>
                                <li class="link">
                                    <a href="directives/TooltipDirective-1.html" data-type="entity-link" >TooltipDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/TooltipDirective-2.html" data-type="entity-link" >TooltipDirective</a>
                                </li>
                            </ul>
                        </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AppService.html" data-type="entity-link" >AppService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthGuard.html" data-type="entity-link" >AuthGuard</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ChangeDetectionService.html" data-type="entity-link" >ChangeDetectionService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CombiSharedService.html" data-type="entity-link" >CombiSharedService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CommonService.html" data-type="entity-link" >CommonService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CommonService-1.html" data-type="entity-link" >CommonService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CommonService-2.html" data-type="entity-link" >CommonService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CommonserviceService.html" data-type="entity-link" >CommonserviceService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LoaderService.html" data-type="entity-link" >LoaderService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LoaderService-1.html" data-type="entity-link" >LoaderService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/NumberConstants.html" data-type="entity-link" >NumberConstants</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RecordrtcService.html" data-type="entity-link" >RecordrtcService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RetaillifeConstants.html" data-type="entity-link" >RetaillifeConstants</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SharedService.html" data-type="entity-link" >SharedService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SharedService-1.html" data-type="entity-link" >SharedService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SharedService-2.html" data-type="entity-link" >SharedService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SharedService-3.html" data-type="entity-link" >SharedService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SharedserviceService.html" data-type="entity-link" >SharedserviceService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ValidationService.html" data-type="entity-link" >ValidationService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ValidationService-1.html" data-type="entity-link" >ValidationService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ValidationService-2.html" data-type="entity-link" >ValidationService</a>
                                </li>
                            </ul>
                        </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#pipes-links"' :
                                'data-bs-target="#xs-pipes-links"' }>
                                <span class="icon ion-md-add"></span>
                                <span>Pipes</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="pipes-links"' : 'id="xs-pipes-links"' }>
                                <li class="link">
                                    <a href="pipes/InrCurrencyPipe.html" data-type="entity-link" >InrCurrencyPipe</a>
                                </li>
                                <li class="link">
                                    <a href="pipes/InrCurrencyPipe-1.html" data-type="entity-link" >InrCurrencyPipe</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});