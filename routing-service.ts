import { Injectable } f;
import { BehaviorSubject, Obs
import { map } from 'rxjs/operators';
import { UploadedFile } from 'src/app/pages;
import { CommonServiceService } 
import { HttpGeneralService } from '

@Injectable({
	providedIn: 'root',
})
export class PaasService {
	businessOrgDetails = new Subject();
	dirtyFormStatus = new Subject();
	bsDetails = new BehaviorSubject({});

	constructor(
		private _http: HttpGeneralService,
		private commonServie: CommonServiceService,
	) {}
	setbusssdetails(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.setbsregdetails, payload);
	}(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.getbsregdetails, payload);
	}
	setbusinessapprovaldetails(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.setbusinessapprovaldetails, payload);
	}
	getbusinessadetails(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.getbusinessapprovaldetails, payload);
	}
	getUsersent(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.getPASSUserConsent, payload);
	}
	seUserConsent(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.setPASSUserConsent, payload);
	}
	getpanancelist(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.getpassfinancelist, payload);
	}
	seananress(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.searchFinancerForBusiness, payload);
	}
	gechFnetails(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.fetchfnrocdetails, payload);
	}

	gedetails(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.getbusinessorgdetails, payload);
	}

	getbtatus(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.getbusinessapprovalstatus, payload);
	}
	gdetailsCR(payload: any): Observable<any> {
		return this._http.post(this.commonServie.getflowType() + '/gails', payload);
	}
	downloadFile(payload: any) {
		return this._http.fileDisplay(API_ENDPOINT.file.get, payload).pipe(map((response: any) => response.result));
	}
	getFindStatus(payload: any): Observable<any> {
		return this._http.post(this.commonServie.getflowType() + '/getFiStatus', payload);
	}
	getBalanceSheetDetails(payload: any): Observable<any> {
		return this._http.post(this.commonServie.getflowType() + '/getBetails', payload);
	}

	getPrils(payload: any): Observable<any> {
		return this._http.post(this.commonServie.getflowType() + '/gettails', payload);
	}

	uploaata(payload: any): Observable<any> {
		return this._http.post(this.commonServie.getflowType() + '/upData', payload);
	}
	setFtailsCR(payload: any): Observable<any> {
		return this._http.post(this.commonServie.getflowType() + '/seails', payload);
	}

	setPetails(payload: any): Observable<any> {
		return this._http.post(this.commonServie.getflowType() + '/setProjtails', payload);
	}
	setation(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.setIncon, payload);
	}
	uplostdata(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.ua, payload);
	}
	setgetails(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.tails, payload);
	}
	getailsv3(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.getilsv3, payload);
	}
	setuploadconsolidatebankstatement(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.settement, payload);
	}
	gettails(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.getails, payload);
	}
	setbsafetch(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.seetch, payload);
	}
	getibbiDetails(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.fetetails, payload);
	}
	fetcfaulterdetails(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.fails, payload);
	}
	getbapistatus(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.getus, payload);
	}
	getCredreDetails(payload: any) {
		return this._http.post(this.commonServie.getflowType() + '/yails', payload);
	}
	fetRankingAndScoreDetails(payload: any) {
		return this._http.post(API_ENDPOINT.user.scf.financier.bsonboarding.fetetails, payload);
	}

	getbsdynamicmenu(payload: any) {
		return this._http.post(API_ENDPOINT.user.financer.bsonboarding.glist, payload);
	}

	getLent(payload: any) {
		return this._http.post(API_ENDPOINT.usness.getLot, payload);
	}
	setinConsent(payload: any) {
		return this._http.post(API_ENDPOINT.usess.setsent, payload);
	}
	getStails(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.useer.getstls, payload);
	}
	searcer(payload: any): Observable<any> {
		return this._http.post(API_ENDPOINT.user.cf.financier.searssforfina
	setetails(payload: any) {
		return this._http.post(API_ENDPOINT.user.fncer.seils, payload);
	}
	getBranchMasters(payload: any) {
		return this._http.post(API_ENDPOINT.user.sf.financier.geter, payload);
	}
	removtyDetails(payload: any) {
		return this._http.post(API_ENDPOINT.user.fier.remoetails, payload);
	}
	getFils(payload: any) {
		return this._http.post(API_ENDPOINT.user.fcer.bding.getails, payload)
	}
	inails(payload: any) {
		return this._http.post(API_ENDPOINT.user.fier.inits, payload)
	}
	setGe(payload: any) {
		return this._http.post(API_ENDPOINT.user.ficer.segle, payload)
	}
	geist(payload: any) {
		return this._http.post(API_ENDPOINT.user.fncer.bsoing.getGsList, payload)
	}
}
