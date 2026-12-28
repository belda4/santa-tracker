import { s as sceneApi } from '../../_476cd1e2.js';
import '../../_7108bf0d.js';
var _globalExport;
(function () {
  var l = {};
  (function (a) {
    function b() {}
    a.inherit = function (a, p) {
      b.prototype = p.prototype;
      a.prototype = new b();
      a.prototype.constructor = a;
    };
    a.generateCallback = function (a, b) {
      return function () {
        b.apply(a, arguments);
      };
    };
    a.NVector = function (a) {
      void 0 === a && (a = 0);
      for (var b = Array(a || 0), h = 0; h < a; ++h) b[h] = 0;
      return b;
    };
    a.is = function (a, b) {
      return null === a ? !1 : b instanceof Function && a instanceof b || void 0 != a.constructor.__implements && a.constructor.__implements[b] ? !0 : !1;
    };
    a.parseUInt = function (a) {
      return Math.abs(parseInt(a));
    };
  })(l);
  var D = Array,
    M = l.NVector;
  "undefined" === typeof l && (l = {});
  "undefined" === typeof l.Collision && (l.Collision = {});
  "undefined" === typeof l.Collision.Shapes && (l.Collision.Shapes = {});
  "undefined" === typeof l.Common && (l.Common = {});
  "undefined" === typeof l.Common.Math && (l.Common.Math = {});
  "undefined" === typeof l.Dynamics && (l.Dynamics = {});
  "undefined" === typeof l.Dynamics.Contacts && (l.Dynamics.Contacts = {});
  "undefined" === typeof l.Dynamics.Controllers && (l.Dynamics.Controllers = {});
  "undefined" === typeof l.Dynamics.Joints && (l.Dynamics.Joints = {});
  (function () {
    function a() {
      a.b2AABB.apply(this, arguments);
    }
    function b() {
      b.b2Bound.apply(this, arguments);
    }
    function n() {
      n.b2BoundValues.apply(this, arguments);
      this.constructor === n && this.b2BoundValues.apply(this, arguments);
    }
    function p() {
      p.b2Collision.apply(this, arguments);
    }
    function h() {
      h.b2ContactID.apply(this, arguments);
      this.constructor === h && this.b2ContactID.apply(this, arguments);
    }
    function g() {
      g.b2ContactPoint.apply(this, arguments);
    }
    function u() {
      u.b2Distance.apply(this, arguments);
    }
    function m() {
      m.b2DistanceInput.apply(this, arguments);
    }
    function w() {
      w.b2DistanceOutput.apply(this, arguments);
    }
    function O() {
      O.b2DistanceProxy.apply(this, arguments);
    }
    function K() {
      K.b2DynamicTree.apply(this, arguments);
      this.constructor === K && this.b2DynamicTree.apply(this, arguments);
    }
    function G() {
      G.b2DynamicTreeBroadPhase.apply(this, arguments);
    }
    function A() {
      A.b2DynamicTreeNode.apply(this, arguments);
    }
    function x() {
      x.b2DynamicTreePair.apply(this, arguments);
    }
    function S() {
      S.b2Manifold.apply(this, arguments);
      this.constructor === S && this.b2Manifold.apply(this, arguments);
    }
    function T() {
      T.b2ManifoldPoint.apply(this, arguments);
      this.constructor === T && this.b2ManifoldPoint.apply(this, arguments);
    }
    function d() {
      d.b2Point.apply(this, arguments);
    }
    function P() {
      P.b2RayCastInput.apply(this, arguments);
      this.constructor === P && this.b2RayCastInput.apply(this, arguments);
    }
    function H() {
      H.b2RayCastOutput.apply(this, arguments);
    }
    function J() {
      J.b2Segment.apply(this, arguments);
    }
    function C() {
      C.b2SeparationFunction.apply(this, arguments);
    }
    function Q() {
      Q.b2Simplex.apply(this, arguments);
      this.constructor === Q && this.b2Simplex.apply(this, arguments);
    }
    function B() {
      B.b2SimplexCache.apply(this, arguments);
    }
    function V() {
      V.b2SimplexVertex.apply(this, arguments);
    }
    function I() {
      I.b2TimeOfImpact.apply(this, arguments);
    }
    function L() {
      L.b2TOIInput.apply(this, arguments);
    }
    function W() {
      W.b2WorldManifold.apply(this, arguments);
      this.constructor === W && this.b2WorldManifold.apply(this, arguments);
    }
    function R() {
      R.ClipVertex.apply(this, arguments);
    }
    function e() {
      e.Features.apply(this, arguments);
    }
    function r() {
      r.b2CircleShape.apply(this, arguments);
      this.constructor === r && this.b2CircleShape.apply(this, arguments);
    }
    function F() {
      F.b2EdgeChainDef.apply(this, arguments);
      this.constructor === F && this.b2EdgeChainDef.apply(this, arguments);
    }
    function f() {
      f.b2EdgeShape.apply(this, arguments);
      this.constructor === f && this.b2EdgeShape.apply(this, arguments);
    }
    function y() {
      y.b2MassData.apply(this, arguments);
    }
    function z() {
      z.b2PolygonShape.apply(this, arguments);
      this.constructor === z && this.b2PolygonShape.apply(this, arguments);
    }
    function N() {
      N.b2Shape.apply(this, arguments);
      this.constructor === N && this.b2Shape.apply(this, arguments);
    }
    function c() {
      c.b2Color.apply(this, arguments);
      this.constructor === c && this.b2Color.apply(this, arguments);
    }
    function k() {
      k.b2Settings.apply(this, arguments);
    }
    function v() {
      v.b2Mat22.apply(this, arguments);
      this.constructor === v && this.b2Mat22.apply(this, arguments);
    }
    function q() {
      q.b2Mat33.apply(this, arguments);
      this.constructor === q && this.b2Mat33.apply(this, arguments);
    }
    function t() {
      t.b2Math.apply(this, arguments);
    }
    function E() {
      E.b2Sweep.apply(this, arguments);
    }
    function da() {
      da.b2Transform.apply(this, arguments);
      this.constructor === da && this.b2Transform.apply(this, arguments);
    }
    function ea() {
      ea.b2Vec2.apply(this, arguments);
      this.constructor === ea && this.b2Vec2.apply(this, arguments);
    }
    function fa() {
      fa.b2Vec3.apply(this, arguments);
      this.constructor === fa && this.b2Vec3.apply(this, arguments);
    }
    function ha() {
      ha.b2Body.apply(this, arguments);
      this.constructor === ha && this.b2Body.apply(this, arguments);
    }
    function ia() {
      ia.b2BodyDef.apply(this, arguments);
      this.constructor === ia && this.b2BodyDef.apply(this, arguments);
    }
    function Qa() {
      Qa.b2ContactFilter.apply(this, arguments);
    }
    function Ra() {
      Ra.b2ContactImpulse.apply(this, arguments);
    }
    function Sa() {
      Sa.b2ContactListener.apply(this, arguments);
    }
    function ja() {
      ja.b2ContactManager.apply(this, arguments);
      this.constructor === ja && this.b2ContactManager.apply(this, arguments);
    }
    function ka() {
      ka.b2DebugDraw.apply(this, arguments);
      this.constructor === ka && this.b2DebugDraw.apply(this, arguments);
    }
    function Ta() {
      Ta.b2DestructionListener.apply(this, arguments);
    }
    function Ua() {
      Ua.b2FilterData.apply(this, arguments);
    }
    function la() {
      la.b2Fixture.apply(this, arguments);
      this.constructor === la && this.b2Fixture.apply(this, arguments);
    }
    function ma() {
      ma.b2FixtureDef.apply(this, arguments);
      this.constructor === ma && this.b2FixtureDef.apply(this, arguments);
    }
    function na() {
      na.b2Island.apply(this, arguments);
      this.constructor === na && this.b2Island.apply(this, arguments);
    }
    function Va() {
      Va.b2TimeStep.apply(this, arguments);
    }
    function oa() {
      oa.b2World.apply(this, arguments);
      this.constructor === oa && this.b2World.apply(this, arguments);
    }
    function Wa() {
      Wa.b2CircleContact.apply(this, arguments);
    }
    function pa() {
      pa.b2Contact.apply(this, arguments);
      this.constructor === pa && this.b2Contact.apply(this, arguments);
    }
    function qa() {
      qa.b2ContactConstraint.apply(this, arguments);
      this.constructor === qa && this.b2ContactConstraint.apply(this, arguments);
    }
    function Xa() {
      Xa.b2ContactConstraintPoint.apply(this, arguments);
    }
    function Ya() {
      Ya.b2ContactEdge.apply(this, arguments);
    }
    function ra() {
      ra.b2ContactFactory.apply(this, arguments);
      this.constructor === ra && this.b2ContactFactory.apply(this, arguments);
    }
    function Za() {
      Za.b2ContactRegister.apply(this, arguments);
    }
    function $a() {
      $a.b2ContactResult.apply(this, arguments);
    }
    function sa() {
      sa.b2ContactSolver.apply(this, arguments);
      this.constructor === sa && this.b2ContactSolver.apply(this, arguments);
    }
    function ab() {
      ab.b2EdgeAndCircleContact.apply(this, arguments);
    }
    function ta() {
      ta.b2NullContact.apply(this, arguments);
      this.constructor === ta && this.b2NullContact.apply(this, arguments);
    }
    function bb() {
      bb.b2PolyAndCircleContact.apply(this, arguments);
    }
    function cb() {
      cb.b2PolyAndEdgeContact.apply(this, arguments);
    }
    function db() {
      db.b2PolygonContact.apply(this, arguments);
    }
    function ua() {
      ua.b2PositionSolverManifold.apply(this, arguments);
      this.constructor === ua && this.b2PositionSolverManifold.apply(this, arguments);
    }
    function eb() {
      eb.b2BuoyancyController.apply(this, arguments);
    }
    function fb() {
      fb.b2ConstantAccelController.apply(this, arguments);
    }
    function gb() {
      gb.b2ConstantForceController.apply(this, arguments);
    }
    function hb() {
      hb.b2Controller.apply(this, arguments);
    }
    function ib() {
      ib.b2ControllerEdge.apply(this, arguments);
    }
    function jb() {
      jb.b2GravityController.apply(this, arguments);
    }
    function kb() {
      kb.b2TensorDampingController.apply(this, arguments);
    }
    function va() {
      va.b2DistanceJoint.apply(this, arguments);
      this.constructor === va && this.b2DistanceJoint.apply(this, arguments);
    }
    function wa() {
      wa.b2DistanceJointDef.apply(this, arguments);
      this.constructor === wa && this.b2DistanceJointDef.apply(this, arguments);
    }
    function xa() {
      xa.b2FrictionJoint.apply(this, arguments);
      this.constructor === xa && this.b2FrictionJoint.apply(this, arguments);
    }
    function ya() {
      ya.b2FrictionJointDef.apply(this, arguments);
      this.constructor === ya && this.b2FrictionJointDef.apply(this, arguments);
    }
    function za() {
      za.b2GearJoint.apply(this, arguments);
      this.constructor === za && this.b2GearJoint.apply(this, arguments);
    }
    function Aa() {
      Aa.b2GearJointDef.apply(this, arguments);
      this.constructor === Aa && this.b2GearJointDef.apply(this, arguments);
    }
    function lb() {
      lb.b2Jacobian.apply(this, arguments);
    }
    function Ba() {
      Ba.b2Joint.apply(this, arguments);
      this.constructor === Ba && this.b2Joint.apply(this, arguments);
    }
    function Ca() {
      Ca.b2JointDef.apply(this, arguments);
      this.constructor === Ca && this.b2JointDef.apply(this, arguments);
    }
    function mb() {
      mb.b2JointEdge.apply(this, arguments);
    }
    function Da() {
      Da.b2LineJoint.apply(this, arguments);
      this.constructor === Da && this.b2LineJoint.apply(this, arguments);
    }
    function Ea() {
      Ea.b2LineJointDef.apply(this, arguments);
      this.constructor === Ea && this.b2LineJointDef.apply(this, arguments);
    }
    function Fa() {
      Fa.b2MouseJoint.apply(this, arguments);
      this.constructor === Fa && this.b2MouseJoint.apply(this, arguments);
    }
    function Ga() {
      Ga.b2MouseJointDef.apply(this, arguments);
      this.constructor === Ga && this.b2MouseJointDef.apply(this, arguments);
    }
    function Ha() {
      Ha.b2PrismaticJoint.apply(this, arguments);
      this.constructor === Ha && this.b2PrismaticJoint.apply(this, arguments);
    }
    function Ia() {
      Ia.b2PrismaticJointDef.apply(this, arguments);
      this.constructor === Ia && this.b2PrismaticJointDef.apply(this, arguments);
    }
    function Ja() {
      Ja.b2PulleyJoint.apply(this, arguments);
      this.constructor === Ja && this.b2PulleyJoint.apply(this, arguments);
    }
    function Ka() {
      Ka.b2PulleyJointDef.apply(this, arguments);
      this.constructor === Ka && this.b2PulleyJointDef.apply(this, arguments);
    }
    function La() {
      La.b2RevoluteJoint.apply(this, arguments);
      this.constructor === La && this.b2RevoluteJoint.apply(this, arguments);
    }
    function Ma() {
      Ma.b2RevoluteJointDef.apply(this, arguments);
      this.constructor === Ma && this.b2RevoluteJointDef.apply(this, arguments);
    }
    function Na() {
      Na.b2WeldJoint.apply(this, arguments);
      this.constructor === Na && this.b2WeldJoint.apply(this, arguments);
    }
    function Oa() {
      Oa.b2WeldJointDef.apply(this, arguments);
      this.constructor === Oa && this.b2WeldJointDef.apply(this, arguments);
    }
    l.Collision.IBroadPhase = "Box2D.Collision.IBroadPhase";
    l.Collision.b2AABB = a;
    l.Collision.b2Bound = b;
    l.Collision.b2BoundValues = n;
    l.Collision.b2Collision = p;
    l.Collision.b2ContactID = h;
    l.Collision.b2ContactPoint = g;
    l.Collision.b2Distance = u;
    l.Collision.b2DistanceInput = m;
    l.Collision.b2DistanceOutput = w;
    l.Collision.b2DistanceProxy = O;
    l.Collision.b2DynamicTree = K;
    l.Collision.b2DynamicTreeBroadPhase = G;
    l.Collision.b2DynamicTreeNode = A;
    l.Collision.b2DynamicTreePair = x;
    l.Collision.b2Manifold = S;
    l.Collision.b2ManifoldPoint = T;
    l.Collision.b2Point = d;
    l.Collision.b2RayCastInput = P;
    l.Collision.b2RayCastOutput = H;
    l.Collision.b2Segment = J;
    l.Collision.b2SeparationFunction = C;
    l.Collision.b2Simplex = Q;
    l.Collision.b2SimplexCache = B;
    l.Collision.b2SimplexVertex = V;
    l.Collision.b2TimeOfImpact = I;
    l.Collision.b2TOIInput = L;
    l.Collision.b2WorldManifold = W;
    l.Collision.ClipVertex = R;
    l.Collision.Features = e;
    l.Collision.Shapes.b2CircleShape = r;
    l.Collision.Shapes.b2EdgeChainDef = F;
    l.Collision.Shapes.b2EdgeShape = f;
    l.Collision.Shapes.b2MassData = y;
    l.Collision.Shapes.b2PolygonShape = z;
    l.Collision.Shapes.b2Shape = N;
    l.Common.b2internal = "Box2D.Common.b2internal";
    l.Common.b2Color = c;
    l.Common.b2Settings = k;
    l.Common.Math.b2Mat22 = v;
    l.Common.Math.b2Mat33 = q;
    l.Common.Math.b2Math = t;
    l.Common.Math.b2Sweep = E;
    l.Common.Math.b2Transform = da;
    l.Common.Math.b2Vec2 = ea;
    l.Common.Math.b2Vec3 = fa;
    l.Dynamics.b2Body = ha;
    l.Dynamics.b2BodyDef = ia;
    l.Dynamics.b2ContactFilter = Qa;
    l.Dynamics.b2ContactImpulse = Ra;
    l.Dynamics.b2ContactListener = Sa;
    l.Dynamics.b2ContactManager = ja;
    l.Dynamics.b2DebugDraw = ka;
    l.Dynamics.b2DestructionListener = Ta;
    l.Dynamics.b2FilterData = Ua;
    l.Dynamics.b2Fixture = la;
    l.Dynamics.b2FixtureDef = ma;
    l.Dynamics.b2Island = na;
    l.Dynamics.b2TimeStep = Va;
    l.Dynamics.b2World = oa;
    l.Dynamics.Contacts.b2CircleContact = Wa;
    l.Dynamics.Contacts.b2Contact = pa;
    l.Dynamics.Contacts.b2ContactConstraint = qa;
    l.Dynamics.Contacts.b2ContactConstraintPoint = Xa;
    l.Dynamics.Contacts.b2ContactEdge = Ya;
    l.Dynamics.Contacts.b2ContactFactory = ra;
    l.Dynamics.Contacts.b2ContactRegister = Za;
    l.Dynamics.Contacts.b2ContactResult = $a;
    l.Dynamics.Contacts.b2ContactSolver = sa;
    l.Dynamics.Contacts.b2EdgeAndCircleContact = ab;
    l.Dynamics.Contacts.b2NullContact = ta;
    l.Dynamics.Contacts.b2PolyAndCircleContact = bb;
    l.Dynamics.Contacts.b2PolyAndEdgeContact = cb;
    l.Dynamics.Contacts.b2PolygonContact = db;
    l.Dynamics.Contacts.b2PositionSolverManifold = ua;
    l.Dynamics.Controllers.b2BuoyancyController = eb;
    l.Dynamics.Controllers.b2ConstantAccelController = fb;
    l.Dynamics.Controllers.b2ConstantForceController = gb;
    l.Dynamics.Controllers.b2Controller = hb;
    l.Dynamics.Controllers.b2ControllerEdge = ib;
    l.Dynamics.Controllers.b2GravityController = jb;
    l.Dynamics.Controllers.b2TensorDampingController = kb;
    l.Dynamics.Joints.b2DistanceJoint = va;
    l.Dynamics.Joints.b2DistanceJointDef = wa;
    l.Dynamics.Joints.b2FrictionJoint = xa;
    l.Dynamics.Joints.b2FrictionJointDef = ya;
    l.Dynamics.Joints.b2GearJoint = za;
    l.Dynamics.Joints.b2GearJointDef = Aa;
    l.Dynamics.Joints.b2Jacobian = lb;
    l.Dynamics.Joints.b2Joint = Ba;
    l.Dynamics.Joints.b2JointDef = Ca;
    l.Dynamics.Joints.b2JointEdge = mb;
    l.Dynamics.Joints.b2LineJoint = Da;
    l.Dynamics.Joints.b2LineJointDef = Ea;
    l.Dynamics.Joints.b2MouseJoint = Fa;
    l.Dynamics.Joints.b2MouseJointDef = Ga;
    l.Dynamics.Joints.b2PrismaticJoint = Ha;
    l.Dynamics.Joints.b2PrismaticJointDef = Ia;
    l.Dynamics.Joints.b2PulleyJoint = Ja;
    l.Dynamics.Joints.b2PulleyJointDef = Ka;
    l.Dynamics.Joints.b2RevoluteJoint = La;
    l.Dynamics.Joints.b2RevoluteJointDef = Ma;
    l.Dynamics.Joints.b2WeldJoint = Na;
    l.Dynamics.Joints.b2WeldJointDef = Oa;
  })();
  l.postDefs = [];
  (function () {
    var a = l.Collision.Shapes.b2CircleShape,
      b = l.Collision.Shapes.b2PolygonShape,
      n = l.Collision.Shapes.b2Shape,
      p = l.Common.b2Settings,
      h = l.Common.Math.b2Math,
      g = l.Common.Math.b2Sweep,
      u = l.Common.Math.b2Transform,
      m = l.Common.Math.b2Vec2,
      w = l.Collision.b2AABB,
      O = l.Collision.b2Bound,
      K = l.Collision.b2BoundValues,
      G = l.Collision.b2Collision,
      A = l.Collision.b2ContactID,
      x = l.Collision.b2ContactPoint,
      S = l.Collision.b2Distance,
      T = l.Collision.b2DistanceInput,
      d = l.Collision.b2DistanceOutput,
      P = l.Collision.b2DistanceProxy,
      H = l.Collision.b2DynamicTree,
      J = l.Collision.b2DynamicTreeBroadPhase,
      C = l.Collision.b2DynamicTreeNode,
      Q = l.Collision.b2DynamicTreePair,
      B = l.Collision.b2Manifold,
      V = l.Collision.b2ManifoldPoint,
      I = l.Collision.b2Point,
      L = l.Collision.b2RayCastInput,
      W = l.Collision.b2RayCastOutput,
      R = l.Collision.b2Segment,
      e = l.Collision.b2SeparationFunction,
      r = l.Collision.b2Simplex,
      F = l.Collision.b2SimplexCache,
      f = l.Collision.b2SimplexVertex,
      y = l.Collision.b2TimeOfImpact,
      z = l.Collision.b2TOIInput,
      N = l.Collision.b2WorldManifold,
      c = l.Collision.ClipVertex,
      k = l.Collision.Features,
      v = l.Collision.IBroadPhase;
    w.b2AABB = function () {
      this.lowerBound = new m();
      this.upperBound = new m();
    };
    w.prototype.IsValid = function () {
      var c = this.upperBound.y - this.lowerBound.y;
      return 0 <= this.upperBound.x - this.lowerBound.x && 0 <= c && this.lowerBound.IsValid() && this.upperBound.IsValid();
    };
    w.prototype.GetCenter = function () {
      return new m((this.lowerBound.x + this.upperBound.x) / 2, (this.lowerBound.y + this.upperBound.y) / 2);
    };
    w.prototype.GetExtents = function () {
      return new m((this.upperBound.x - this.lowerBound.x) / 2, (this.upperBound.y - this.lowerBound.y) / 2);
    };
    w.prototype.Contains = function (c) {
      return this.lowerBound.x <= c.lowerBound.x && this.lowerBound.y <= c.lowerBound.y && c.upperBound.x <= this.upperBound.x && c.upperBound.y <= this.upperBound.y;
    };
    w.prototype.RayCast = function (c, k) {
      var q = -Number.MAX_VALUE,
        e = Number.MAX_VALUE,
        t = k.p1.x,
        r = k.p1.y,
        v = k.p2.x - k.p1.x;
      k = k.p2.y - k.p1.y;
      var f = Math.abs(k),
        a = c.normal;
      if (Math.abs(v) < Number.MIN_VALUE) {
        if (t < this.lowerBound.x || this.upperBound.x < t) return !1;
      } else {
        var d = 1 / v;
        v = (this.lowerBound.x - t) * d;
        t = (this.upperBound.x - t) * d;
        d = -1;
        v > t && (d = v, v = t, t = d, d = 1);
        v > q && (a.x = d, a.y = 0, q = v);
        e = Math.min(e, t);
        if (q > e) return !1;
      }
      if (f < Number.MIN_VALUE) {
        if (r < this.lowerBound.y || this.upperBound.y < r) return !1;
      } else if (d = 1 / k, v = (this.lowerBound.y - r) * d, t = (this.upperBound.y - r) * d, d = -1, v > t && (d = v, v = t, t = d, d = 1), v > q && (a.y = d, a.x = 0, q = v), e = Math.min(e, t), q > e) return !1;
      c.fraction = q;
      return !0;
    };
    w.prototype.TestOverlap = function (c) {
      var q = c.lowerBound.y - this.upperBound.y,
        k = this.lowerBound.y - c.upperBound.y;
      return 0 < c.lowerBound.x - this.upperBound.x || 0 < q || 0 < this.lowerBound.x - c.upperBound.x || 0 < k ? !1 : !0;
    };
    w.Combine = function (c, k) {
      var q = new w();
      q.Combine(c, k);
      return q;
    };
    w.prototype.Combine = function (c, k) {
      this.lowerBound.x = Math.min(c.lowerBound.x, k.lowerBound.x);
      this.lowerBound.y = Math.min(c.lowerBound.y, k.lowerBound.y);
      this.upperBound.x = Math.max(c.upperBound.x, k.upperBound.x);
      this.upperBound.y = Math.max(c.upperBound.y, k.upperBound.y);
    };
    O.b2Bound = function () {};
    O.prototype.IsLower = function () {
      return 0 == (this.value & 1);
    };
    O.prototype.IsUpper = function () {
      return 1 == (this.value & 1);
    };
    O.prototype.Swap = function (c) {
      var q = this.value,
        k = this.proxy,
        e = this.stabbingCount;
      this.value = c.value;
      this.proxy = c.proxy;
      this.stabbingCount = c.stabbingCount;
      c.value = q;
      c.proxy = k;
      c.stabbingCount = e;
    };
    K.b2BoundValues = function () {};
    K.prototype.b2BoundValues = function () {
      this.lowerValues = new M();
      this.lowerValues[0] = 0;
      this.lowerValues[1] = 0;
      this.upperValues = new M();
      this.upperValues[0] = 0;
      this.upperValues[1] = 0;
    };
    G.b2Collision = function () {};
    G.ClipSegmentToLine = function (c, k, e, v) {
      void 0 === v && (v = 0);
      var q = 0;
      var t = k[0];
      var r = t.v;
      t = k[1];
      var E = t.v,
        f = e.x * r.x + e.y * r.y - v;
      t = e.x * E.x + e.y * E.y - v;
      0 >= f && c[q++].Set(k[0]);
      0 >= t && c[q++].Set(k[1]);
      0 > f * t && (e = f / (f - t), t = c[q], t = t.v, t.x = r.x + e * (E.x - r.x), t.y = r.y + e * (E.y - r.y), t = c[q], t.id = (0 < f ? k[0] : k[1]).id, ++q);
      return q;
    };
    G.EdgeSeparation = function (c, k, e, r, v) {
      void 0 === e && (e = 0);
      parseInt(c.m_vertexCount);
      var q = c.m_vertices,
        t = c.m_normals;
      c = parseInt(r.m_vertexCount);
      r = r.m_vertices;
      var E = k.R;
      var f = t[e];
      t = E.col1.x * f.x + E.col2.x * f.y;
      var a = E.col1.y * f.x + E.col2.y * f.y;
      E = v.R;
      var d = E.col1.x * t + E.col1.y * a;
      E = E.col2.x * t + E.col2.y * a;
      for (var y = 0, z = Number.MAX_VALUE, m = 0; m < c; ++m) f = r[m], f = f.x * d + f.y * E, f < z && (z = f, y = m);
      f = q[e];
      E = k.R;
      e = k.position.x + (E.col1.x * f.x + E.col2.x * f.y);
      k = k.position.y + (E.col1.y * f.x + E.col2.y * f.y);
      f = r[y];
      E = v.R;
      return (v.position.x + (E.col1.x * f.x + E.col2.x * f.y) - e) * t + (v.position.y + (E.col1.y * f.x + E.col2.y * f.y) - k) * a;
    };
    G.FindMaxSeparation = function (c, k, e, r, v) {
      var q = parseInt(k.m_vertexCount),
        t = k.m_normals;
      var E = v.R;
      var f = r.m_centroid;
      var a = v.position.x + (E.col1.x * f.x + E.col2.x * f.y),
        d = v.position.y + (E.col1.y * f.x + E.col2.y * f.y);
      E = e.R;
      f = k.m_centroid;
      a -= e.position.x + (E.col1.x * f.x + E.col2.x * f.y);
      d -= e.position.y + (E.col1.y * f.x + E.col2.y * f.y);
      E = a * e.R.col1.x + d * e.R.col1.y;
      d = a * e.R.col2.x + d * e.R.col2.y;
      a = 0;
      for (var y = -Number.MAX_VALUE, z = 0; z < q; ++z) f = t[z], f = f.x * E + f.y * d, f > y && (y = f, a = z);
      t = G.EdgeSeparation(k, e, a, r, v);
      y = parseInt(0 <= a - 1 ? a - 1 : q - 1);
      E = G.EdgeSeparation(k, e, y, r, v);
      z = parseInt(a + 1 < q ? a + 1 : 0);
      d = G.EdgeSeparation(k, e, z, r, v);
      if (E > t && E > d) f = -1;else if (d > t) f = 1, y = z, E = d;else return c[0] = a, t;
      for (;;) if (a = -1 == f ? 0 <= y - 1 ? y - 1 : q - 1 : y + 1 < q ? y + 1 : 0, t = G.EdgeSeparation(k, e, a, r, v), t > E) y = a, E = t;else break;
      c[0] = y;
      return E;
    };
    G.FindIncidentEdge = function (c, k, e, v, r, f) {
      void 0 === v && (v = 0);
      parseInt(k.m_vertexCount);
      var q = k.m_normals,
        t = parseInt(r.m_vertexCount);
      k = r.m_vertices;
      r = r.m_normals;
      var E = e.R;
      e = q[v];
      q = E.col1.x * e.x + E.col2.x * e.y;
      var a = E.col1.y * e.x + E.col2.y * e.y;
      E = f.R;
      e = E.col1.x * q + E.col1.y * a;
      a = E.col2.x * q + E.col2.y * a;
      q = e;
      E = 0;
      for (var d = Number.MAX_VALUE, y = 0; y < t; ++y) e = r[y], e = q * e.x + a * e.y, e < d && (d = e, E = y);
      r = parseInt(E);
      q = parseInt(r + 1 < t ? r + 1 : 0);
      t = c[0];
      e = k[r];
      E = f.R;
      t.v.x = f.position.x + (E.col1.x * e.x + E.col2.x * e.y);
      t.v.y = f.position.y + (E.col1.y * e.x + E.col2.y * e.y);
      t.id.features.referenceEdge = v;
      t.id.features.incidentEdge = r;
      t.id.features.incidentVertex = 0;
      t = c[1];
      e = k[q];
      E = f.R;
      t.v.x = f.position.x + (E.col1.x * e.x + E.col2.x * e.y);
      t.v.y = f.position.y + (E.col1.y * e.x + E.col2.y * e.y);
      t.id.features.referenceEdge = v;
      t.id.features.incidentEdge = q;
      t.id.features.incidentVertex = 1;
    };
    G.MakeClipPointVector = function () {
      var q = new D(2);
      q[0] = new c();
      q[1] = new c();
      return q;
    };
    G.CollidePolygons = function (c, e, k, r, v) {
      c.m_pointCount = 0;
      var q = e.m_radius + r.m_radius;
      G.s_edgeAO[0] = 0;
      var t = G.FindMaxSeparation(G.s_edgeAO, e, k, r, v);
      var f = G.s_edgeAO[0];
      if (!(t > q)) {
        G.s_edgeBO[0] = 0;
        var E = G.FindMaxSeparation(G.s_edgeBO, r, v, e, k);
        var a = G.s_edgeBO[0];
        if (!(E > q)) {
          E > .98 * t + .001 ? (t = r, r = e, e = v, v = a, c.m_type = B.e_faceB, f = 1) : (t = e, e = k, k = v, v = f, c.m_type = B.e_faceA, f = 0);
          a = G.s_incidentEdge;
          G.FindIncidentEdge(a, t, e, v, r, k);
          E = parseInt(t.m_vertexCount);
          t = t.m_vertices;
          r = t[v];
          var d = v + 1 < E ? t[parseInt(v + 1)] : t[0];
          t = G.s_localTangent;
          t.Set(d.x - r.x, d.y - r.y);
          t.Normalize();
          E = G.s_localNormal;
          E.x = t.y;
          E.y = -t.x;
          var y = G.s_planePoint;
          y.Set(.5 * (r.x + d.x), .5 * (r.y + d.y));
          var z = G.s_tangent;
          v = e.R;
          z.x = v.col1.x * t.x + v.col2.x * t.y;
          z.y = v.col1.y * t.x + v.col2.y * t.y;
          var m = G.s_tangent2;
          m.x = -z.x;
          m.y = -z.y;
          t = G.s_normal;
          t.x = z.y;
          t.y = -z.x;
          var F = G.s_v11,
            b = G.s_v12;
          F.x = e.position.x + (v.col1.x * r.x + v.col2.x * r.y);
          F.y = e.position.y + (v.col1.y * r.x + v.col2.y * r.y);
          b.x = e.position.x + (v.col1.x * d.x + v.col2.x * d.y);
          b.y = e.position.y + (v.col1.y * d.x + v.col2.y * d.y);
          e = t.x * F.x + t.y * F.y;
          v = z.x * b.x + z.y * b.y + q;
          d = G.s_clipPoints1;
          r = G.s_clipPoints2;
          a = G.ClipSegmentToLine(d, a, m, -z.x * F.x - z.y * F.y + q);
          if (!(2 > a || (a = G.ClipSegmentToLine(r, d, z, v), 2 > a))) {
            c.m_localPlaneNormal.SetV(E);
            c.m_localPoint.SetV(y);
            for (y = E = 0; y < p.b2_maxManifoldPoints; ++y) a = r[y], t.x * a.v.x + t.y * a.v.y - e <= q && (z = c.m_points[E], v = k.R, m = a.v.x - k.position.x, F = a.v.y - k.position.y, z.m_localPoint.x = m * v.col1.x + F * v.col1.y, z.m_localPoint.y = m * v.col2.x + F * v.col2.y, z.m_id.Set(a.id), z.m_id.features.flip = f, ++E);
            c.m_pointCount = E;
          }
        }
      }
    };
    G.CollideCircles = function (c, e, k, v, r) {
      c.m_pointCount = 0;
      var q = k.R;
      var t = e.m_p;
      var f = k.position.x + (q.col1.x * t.x + q.col2.x * t.y);
      k = k.position.y + (q.col1.y * t.x + q.col2.y * t.y);
      q = r.R;
      t = v.m_p;
      f = r.position.x + (q.col1.x * t.x + q.col2.x * t.y) - f;
      r = r.position.y + (q.col1.y * t.x + q.col2.y * t.y) - k;
      q = e.m_radius + v.m_radius;
      f * f + r * r > q * q || (c.m_type = B.e_circles, c.m_localPoint.SetV(e.m_p), c.m_localPlaneNormal.SetZero(), c.m_pointCount = 1, c.m_points[0].m_localPoint.SetV(v.m_p), c.m_points[0].m_id.key = 0);
    };
    G.CollidePolygonAndCircle = function (c, e, k, v, r) {
      c.m_pointCount = 0;
      var q = r.R;
      var t = v.m_p;
      var f = r.position.y + (q.col1.y * t.x + q.col2.y * t.y);
      var E = r.position.x + (q.col1.x * t.x + q.col2.x * t.y) - k.position.x;
      var a = f - k.position.y;
      q = k.R;
      k = E * q.col1.x + a * q.col1.y;
      q = E * q.col2.x + a * q.col2.y;
      var d = 0;
      r = -Number.MAX_VALUE;
      f = e.m_radius + v.m_radius;
      var y = parseInt(e.m_vertexCount),
        z = e.m_vertices;
      e = e.m_normals;
      for (var m = 0; m < y; ++m) {
        t = z[m];
        E = k - t.x;
        a = q - t.y;
        t = e[m];
        t = t.x * E + t.y * a;
        if (t > f) return;
        t > r && (r = t, d = m);
      }
      t = parseInt(d);
      a = parseInt(t + 1 < y ? t + 1 : 0);
      E = z[t];
      z = z[a];
      if (r < Number.MIN_VALUE) c.m_pointCount = 1, c.m_type = B.e_faceA, c.m_localPlaneNormal.SetV(e[d]), c.m_localPoint.x = .5 * (E.x + z.x), c.m_localPoint.y = .5 * (E.y + z.y);else if (r = (k - z.x) * (E.x - z.x) + (q - z.y) * (E.y - z.y), 0 >= (k - E.x) * (z.x - E.x) + (q - E.y) * (z.y - E.y)) {
        if ((k - E.x) * (k - E.x) + (q - E.y) * (q - E.y) > f * f) return;
        c.m_pointCount = 1;
        c.m_type = B.e_faceA;
        c.m_localPlaneNormal.x = k - E.x;
        c.m_localPlaneNormal.y = q - E.y;
        c.m_localPlaneNormal.Normalize();
        c.m_localPoint.SetV(E);
      } else if (0 >= r) {
        if ((k - z.x) * (k - z.x) + (q - z.y) * (q - z.y) > f * f) return;
        c.m_pointCount = 1;
        c.m_type = B.e_faceA;
        c.m_localPlaneNormal.x = k - z.x;
        c.m_localPlaneNormal.y = q - z.y;
        c.m_localPlaneNormal.Normalize();
        c.m_localPoint.SetV(z);
      } else {
        d = .5 * (E.x + z.x);
        z = .5 * (E.y + z.y);
        r = (k - d) * e[t].x + (q - z) * e[t].y;
        if (r > f) return;
        c.m_pointCount = 1;
        c.m_type = B.e_faceA;
        c.m_localPlaneNormal.x = e[t].x;
        c.m_localPlaneNormal.y = e[t].y;
        c.m_localPlaneNormal.Normalize();
        c.m_localPoint.Set(d, z);
      }
      c.m_points[0].m_localPoint.SetV(v.m_p);
      c.m_points[0].m_id.key = 0;
    };
    G.TestOverlap = function (c, e) {
      var q = e.lowerBound,
        k = c.upperBound,
        t = q.x - k.x,
        r = q.y - k.y;
      q = c.lowerBound;
      k = e.upperBound;
      c = q.y - k.y;
      return 0 < t || 0 < r || 0 < q.x - k.x || 0 < c ? !1 : !0;
    };
    l.postDefs.push(function () {
      l.Collision.b2Collision.s_incidentEdge = G.MakeClipPointVector();
      l.Collision.b2Collision.s_clipPoints1 = G.MakeClipPointVector();
      l.Collision.b2Collision.s_clipPoints2 = G.MakeClipPointVector();
      l.Collision.b2Collision.s_edgeAO = new M(1);
      l.Collision.b2Collision.s_edgeBO = new M(1);
      l.Collision.b2Collision.s_localTangent = new m();
      l.Collision.b2Collision.s_localNormal = new m();
      l.Collision.b2Collision.s_planePoint = new m();
      l.Collision.b2Collision.s_normal = new m();
      l.Collision.b2Collision.s_tangent = new m();
      l.Collision.b2Collision.s_tangent2 = new m();
      l.Collision.b2Collision.s_v11 = new m();
      l.Collision.b2Collision.s_v12 = new m();
      l.Collision.b2Collision.b2CollidePolyTempVec = new m();
      l.Collision.b2Collision.b2_nullFeature = 255;
    });
    A.b2ContactID = function () {
      this.features = new k();
    };
    A.prototype.b2ContactID = function () {
      this.features._m_id = this;
    };
    A.prototype.Set = function (c) {
      this.key = c._key;
    };
    A.prototype.Copy = function () {
      var c = new A();
      c.key = this.key;
      return c;
    };
    Object.defineProperty(A.prototype, "key", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._key;
      }
    });
    Object.defineProperty(A.prototype, "key", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._key = c;
        this.features._referenceEdge = this._key & 255;
        this.features._incidentEdge = (this._key & 65280) >> 8 & 255;
        this.features._incidentVertex = (this._key & 16711680) >> 16 & 255;
        this.features._flip = (this._key & 4278190080) >> 24 & 255;
      }
    });
    x.b2ContactPoint = function () {
      this.position = new m();
      this.velocity = new m();
      this.normal = new m();
      this.id = new A();
    };
    S.b2Distance = function () {};
    S.Distance = function (c, e, k) {
      ++S.b2_gjkCalls;
      var q = k.proxyA,
        t = k.proxyB,
        r = k.transformA,
        v = k.transformB,
        f = S.s_simplex;
      f.ReadCache(e, q, r, t, v);
      var E = f.m_vertices,
        a = S.s_saveA,
        d = S.s_saveB;
      f.GetClosestPoint().LengthSquared();
      for (var y, z, F = 0; 20 > F;) {
        var b = f.m_count;
        for (y = 0; y < b; y++) a[y] = E[y].indexA, d[y] = E[y].indexB;
        switch (f.m_count) {
          case 1:
            break;
          case 2:
            f.Solve2();
            break;
          case 3:
            f.Solve3();
            break;
          default:
            p.b2Assert(!1);
        }
        if (3 == f.m_count) break;
        z = f.GetClosestPoint();
        z.LengthSquared();
        y = f.GetSearchDirection();
        if (y.LengthSquared() < Number.MIN_VALUE * Number.MIN_VALUE) break;
        z = E[f.m_count];
        z.indexA = q.GetSupport(h.MulTMV(r.R, y.GetNegative()));
        z.wA = h.MulX(r, q.GetVertex(z.indexA));
        z.indexB = t.GetSupport(h.MulTMV(v.R, y));
        z.wB = h.MulX(v, t.GetVertex(z.indexB));
        z.w = h.SubtractVV(z.wB, z.wA);
        ++F;
        ++S.b2_gjkIters;
        var N = !1;
        for (y = 0; y < b; y++) if (z.indexA == a[y] && z.indexB == d[y]) {
          N = !0;
          break;
        }
        if (N) break;
        ++f.m_count;
      }
      S.b2_gjkMaxIters = h.Max(S.b2_gjkMaxIters, F);
      f.GetWitnessPoints(c.pointA, c.pointB);
      c.distance = h.SubtractVV(c.pointA, c.pointB).Length();
      c.iterations = F;
      f.WriteCache(e);
      k.useRadii && (e = q.m_radius, t = t.m_radius, c.distance > e + t && c.distance > Number.MIN_VALUE ? (c.distance -= e + t, k = h.SubtractVV(c.pointB, c.pointA), k.Normalize(), c.pointA.x += e * k.x, c.pointA.y += e * k.y, c.pointB.x -= t * k.x, c.pointB.y -= t * k.y) : (z = new m(), z.x = .5 * (c.pointA.x + c.pointB.x), z.y = .5 * (c.pointA.y + c.pointB.y), c.pointA.x = c.pointB.x = z.x, c.pointA.y = c.pointB.y = z.y, c.distance = 0));
    };
    l.postDefs.push(function () {
      l.Collision.b2Distance.s_simplex = new r();
      l.Collision.b2Distance.s_saveA = new M(3);
      l.Collision.b2Distance.s_saveB = new M(3);
    });
    T.b2DistanceInput = function () {};
    d.b2DistanceOutput = function () {
      this.pointA = new m();
      this.pointB = new m();
    };
    P.b2DistanceProxy = function () {};
    P.prototype.Set = function (c) {
      switch (c.GetType()) {
        case n.e_circleShape:
          c = c instanceof a ? c : null;
          this.m_vertices = new D(1, !0);
          this.m_vertices[0] = c.m_p;
          this.m_count = 1;
          this.m_radius = c.m_radius;
          break;
        case n.e_polygonShape:
          c = c instanceof b ? c : null;
          this.m_vertices = c.m_vertices;
          this.m_count = c.m_vertexCount;
          this.m_radius = c.m_radius;
          break;
        default:
          p.b2Assert(!1);
      }
    };
    P.prototype.GetSupport = function (c) {
      for (var k = 0, e = this.m_vertices[0].x * c.x + this.m_vertices[0].y * c.y, q = 1; q < this.m_count; ++q) {
        var r = this.m_vertices[q].x * c.x + this.m_vertices[q].y * c.y;
        r > e && (k = q, e = r);
      }
      return k;
    };
    P.prototype.GetSupportVertex = function (c) {
      for (var k = 0, e = this.m_vertices[0].x * c.x + this.m_vertices[0].y * c.y, q = 1; q < this.m_count; ++q) {
        var r = this.m_vertices[q].x * c.x + this.m_vertices[q].y * c.y;
        r > e && (k = q, e = r);
      }
      return this.m_vertices[k];
    };
    P.prototype.GetVertexCount = function () {
      return this.m_count;
    };
    P.prototype.GetVertex = function (c) {
      void 0 === c && (c = 0);
      p.b2Assert(0 <= c && c < this.m_count);
      return this.m_vertices[c];
    };
    H.b2DynamicTree = function () {};
    H.prototype.b2DynamicTree = function () {
      this.m_freeList = this.m_root = null;
      this.m_insertionCount = this.m_path = 0;
    };
    H.prototype.CreateProxy = function (c, k) {
      var e = this.AllocateNode(),
        q = p.b2_aabbExtension,
        t = p.b2_aabbExtension;
      e.aabb.lowerBound.x = c.lowerBound.x - q;
      e.aabb.lowerBound.y = c.lowerBound.y - t;
      e.aabb.upperBound.x = c.upperBound.x + q;
      e.aabb.upperBound.y = c.upperBound.y + t;
      e.userData = k;
      this.InsertLeaf(e);
      return e;
    };
    H.prototype.DestroyProxy = function (c) {
      this.RemoveLeaf(c);
      this.FreeNode(c);
    };
    H.prototype.MoveProxy = function (c, e, k) {
      p.b2Assert(c.IsLeaf());
      if (c.aabb.Contains(e)) return !1;
      this.RemoveLeaf(c);
      var q = p.b2_aabbExtension + p.b2_aabbMultiplier * (0 < k.x ? k.x : -k.x);
      k = p.b2_aabbExtension + p.b2_aabbMultiplier * (0 < k.y ? k.y : -k.y);
      c.aabb.lowerBound.x = e.lowerBound.x - q;
      c.aabb.lowerBound.y = e.lowerBound.y - k;
      c.aabb.upperBound.x = e.upperBound.x + q;
      c.aabb.upperBound.y = e.upperBound.y + k;
      this.InsertLeaf(c);
      return !0;
    };
    H.prototype.Rebalance = function (c) {
      void 0 === c && (c = 0);
      if (null != this.m_root) for (var k = 0; k < c; k++) {
        for (var e = this.m_root, q = 0; 0 == e.IsLeaf();) e = this.m_path >> q & 1 ? e.child2 : e.child1, q = q + 1 & 31;
        ++this.m_path;
        this.RemoveLeaf(e);
        this.InsertLeaf(e);
      }
    };
    H.prototype.GetFatAABB = function (c) {
      return c.aabb;
    };
    H.prototype.GetUserData = function (c) {
      return c.userData;
    };
    H.prototype.Query = function (c, e) {
      if (null != this.m_root) {
        var k = new D(),
          q = 0;
        for (k[q++] = this.m_root; 0 < q;) {
          var t = k[--q];
          if (t.aabb.TestOverlap(e)) if (t.IsLeaf()) {
            if (!c(t)) break;
          } else k[q++] = t.child1, k[q++] = t.child2;
        }
      }
    };
    H.prototype.RayCast = function (c, k) {
      if (null != this.m_root) {
        var e = k.p1,
          q = k.p2,
          t = h.SubtractVV(e, q);
        t.Normalize();
        t = h.CrossFV(1, t);
        var r = h.AbsV(t),
          v = k.maxFraction,
          f = new w();
        var a = e.x + v * (q.x - e.x);
        v = e.y + v * (q.y - e.y);
        f.lowerBound.x = Math.min(e.x, a);
        f.lowerBound.y = Math.min(e.y, v);
        f.upperBound.x = Math.max(e.x, a);
        f.upperBound.y = Math.max(e.y, v);
        var d = new D(),
          y = 0;
        for (d[y++] = this.m_root; 0 < y;) if (a = d[--y], 0 != a.aabb.TestOverlap(f)) {
          v = a.aabb.GetCenter();
          var z = a.aabb.GetExtents();
          if (!(0 < Math.abs(t.x * (e.x - v.x) + t.y * (e.y - v.y)) - r.x * z.x - r.y * z.y)) if (a.IsLeaf()) {
            v = new L();
            v.p1 = k.p1;
            v.p2 = k.p2;
            v.maxFraction = k.maxFraction;
            v = c(v, a);
            if (0 == v) break;
            0 < v && (a = e.x + v * (q.x - e.x), v = e.y + v * (q.y - e.y), f.lowerBound.x = Math.min(e.x, a), f.lowerBound.y = Math.min(e.y, v), f.upperBound.x = Math.max(e.x, a), f.upperBound.y = Math.max(e.y, v));
          } else d[y++] = a.child1, d[y++] = a.child2;
        }
      }
    };
    H.prototype.AllocateNode = function () {
      if (this.m_freeList) {
        var c = this.m_freeList;
        this.m_freeList = c.parent;
        c.parent = null;
        c.child1 = null;
        c.child2 = null;
        return c;
      }
      return new C();
    };
    H.prototype.FreeNode = function (c) {
      c.parent = this.m_freeList;
      this.m_freeList = c;
    };
    H.prototype.InsertLeaf = function (c) {
      ++this.m_insertionCount;
      if (null == this.m_root) this.m_root = c, this.m_root.parent = null;else {
        var e = c.aabb.GetCenter(),
          k = this.m_root;
        if (0 == k.IsLeaf()) {
          do {
            var q = k.child1;
            k = k.child2;
            k = Math.abs((q.aabb.lowerBound.x + q.aabb.upperBound.x) / 2 - e.x) + Math.abs((q.aabb.lowerBound.y + q.aabb.upperBound.y) / 2 - e.y) < Math.abs((k.aabb.lowerBound.x + k.aabb.upperBound.x) / 2 - e.x) + Math.abs((k.aabb.lowerBound.y + k.aabb.upperBound.y) / 2 - e.y) ? q : k;
          } while (0 == k.IsLeaf());
        }
        e = k.parent;
        q = this.AllocateNode();
        q.parent = e;
        q.userData = null;
        q.aabb.Combine(c.aabb, k.aabb);
        if (e) {
          k.parent.child1 == k ? e.child1 = q : e.child2 = q;
          q.child1 = k;
          q.child2 = c;
          k.parent = q;
          c.parent = q;
          do {
            if (e.aabb.Contains(q.aabb)) break;
            e.aabb.Combine(e.child1.aabb, e.child2.aabb);
            q = e;
            e = e.parent;
          } while (e);
        } else q.child1 = k, q.child2 = c, k.parent = q, this.m_root = c.parent = q;
      }
    };
    H.prototype.RemoveLeaf = function (c) {
      if (c == this.m_root) this.m_root = null;else {
        var e = c.parent,
          k = e.parent;
        c = e.child1 == c ? e.child2 : e.child1;
        if (k) for (k.child1 == e ? k.child1 = c : k.child2 = c, c.parent = k, this.FreeNode(e); k;) {
          e = k.aabb;
          k.aabb = w.Combine(k.child1.aabb, k.child2.aabb);
          if (e.Contains(k.aabb)) break;
          k = k.parent;
        } else this.m_root = c, c.parent = null, this.FreeNode(e);
      }
    };
    J.b2DynamicTreeBroadPhase = function () {
      this.m_tree = new H();
      this.m_moveBuffer = new D();
      this.m_pairBuffer = new D();
      this.m_pairCount = 0;
    };
    J.prototype.CreateProxy = function (c, e) {
      c = this.m_tree.CreateProxy(c, e);
      ++this.m_proxyCount;
      this.BufferMove(c);
      return c;
    };
    J.prototype.DestroyProxy = function (c) {
      this.UnBufferMove(c);
      --this.m_proxyCount;
      this.m_tree.DestroyProxy(c);
    };
    J.prototype.MoveProxy = function (c, e, k) {
      this.m_tree.MoveProxy(c, e, k) && this.BufferMove(c);
    };
    J.prototype.TestOverlap = function (c, e) {
      c = this.m_tree.GetFatAABB(c);
      e = this.m_tree.GetFatAABB(e);
      return c.TestOverlap(e);
    };
    J.prototype.GetUserData = function (c) {
      return this.m_tree.GetUserData(c);
    };
    J.prototype.GetFatAABB = function (c) {
      return this.m_tree.GetFatAABB(c);
    };
    J.prototype.GetProxyCount = function () {
      return this.m_proxyCount;
    };
    J.prototype.UpdatePairs = function (c) {
      function e(c) {
        if (c == v) return !0;
        k.m_pairCount == k.m_pairBuffer.length && (k.m_pairBuffer[k.m_pairCount] = new Q());
        var e = k.m_pairBuffer[k.m_pairCount];
        e.proxyA = c < v ? c : v;
        e.proxyB = c >= v ? c : v;
        ++k.m_pairCount;
        return !0;
      }
      var k = this,
        q = k.m_pairCount = 0;
      for (q = 0; q < k.m_moveBuffer.length; ++q) {
        var v = k.m_moveBuffer[q];
        var r = k.m_tree.GetFatAABB(v);
        k.m_tree.Query(e, r);
      }
      for (q = k.m_moveBuffer.length = 0; q < k.m_pairCount;) {
        r = k.m_pairBuffer[q];
        var f = k.m_tree.GetUserData(r.proxyA),
          a = k.m_tree.GetUserData(r.proxyB);
        c(f, a);
        for (++q; q < k.m_pairCount;) {
          f = k.m_pairBuffer[q];
          if (f.proxyA != r.proxyA || f.proxyB != r.proxyB) break;
          ++q;
        }
      }
    };
    J.prototype.Query = function (c, k) {
      this.m_tree.Query(c, k);
    };
    J.prototype.RayCast = function (c, k) {
      this.m_tree.RayCast(c, k);
    };
    J.prototype.Validate = function () {};
    J.prototype.Rebalance = function (c) {
      void 0 === c && (c = 0);
      this.m_tree.Rebalance(c);
    };
    J.prototype.BufferMove = function (c) {
      this.m_moveBuffer[this.m_moveBuffer.length] = c;
    };
    J.prototype.UnBufferMove = function (c) {
      c = parseInt(this.m_moveBuffer.indexOf(c));
      this.m_moveBuffer.splice(c, 1);
    };
    J.prototype.ComparePairs = function () {
      return 0;
    };
    J.__implements = {};
    J.__implements[v] = !0;
    C.b2DynamicTreeNode = function () {
      this.aabb = new w();
    };
    C.prototype.IsLeaf = function () {
      return null == this.child1;
    };
    Q.b2DynamicTreePair = function () {};
    B.b2Manifold = function () {
      this.m_pointCount = 0;
    };
    B.prototype.b2Manifold = function () {
      this.m_points = new D(p.b2_maxManifoldPoints);
      for (var c = 0; c < p.b2_maxManifoldPoints; c++) this.m_points[c] = new V();
      this.m_localPlaneNormal = new m();
      this.m_localPoint = new m();
    };
    B.prototype.Reset = function () {
      for (var c = 0; c < p.b2_maxManifoldPoints; c++) (this.m_points[c] instanceof V ? this.m_points[c] : null).Reset();
      this.m_localPlaneNormal.SetZero();
      this.m_localPoint.SetZero();
      this.m_pointCount = this.m_type = 0;
    };
    B.prototype.Set = function (c) {
      this.m_pointCount = c.m_pointCount;
      for (var k = 0; k < p.b2_maxManifoldPoints; k++) (this.m_points[k] instanceof V ? this.m_points[k] : null).Set(c.m_points[k]);
      this.m_localPlaneNormal.SetV(c.m_localPlaneNormal);
      this.m_localPoint.SetV(c.m_localPoint);
      this.m_type = c.m_type;
    };
    B.prototype.Copy = function () {
      var c = new B();
      c.Set(this);
      return c;
    };
    l.postDefs.push(function () {
      l.Collision.b2Manifold.e_circles = 1;
      l.Collision.b2Manifold.e_faceA = 2;
      l.Collision.b2Manifold.e_faceB = 4;
    });
    V.b2ManifoldPoint = function () {
      this.m_localPoint = new m();
      this.m_id = new A();
    };
    V.prototype.b2ManifoldPoint = function () {
      this.Reset();
    };
    V.prototype.Reset = function () {
      this.m_localPoint.SetZero();
      this.m_tangentImpulse = this.m_normalImpulse = 0;
      this.m_id.key = 0;
    };
    V.prototype.Set = function (c) {
      this.m_localPoint.SetV(c.m_localPoint);
      this.m_normalImpulse = c.m_normalImpulse;
      this.m_tangentImpulse = c.m_tangentImpulse;
      this.m_id.Set(c.m_id);
    };
    I.b2Point = function () {
      this.p = new m();
    };
    I.prototype.Support = function () {
      return this.p;
    };
    I.prototype.GetFirstVertex = function () {
      return this.p;
    };
    L.b2RayCastInput = function () {
      this.p1 = new m();
      this.p2 = new m();
    };
    L.prototype.b2RayCastInput = function (c, k, e) {
      void 0 === c && (c = null);
      void 0 === k && (k = null);
      void 0 === e && (e = 1);
      c && this.p1.SetV(c);
      k && this.p2.SetV(k);
      this.maxFraction = e;
    };
    W.b2RayCastOutput = function () {
      this.normal = new m();
    };
    R.b2Segment = function () {
      this.p1 = new m();
      this.p2 = new m();
    };
    R.prototype.TestSegment = function (c, k, e, v) {
      void 0 === v && (v = 0);
      var q = e.p1,
        r = e.p2.x - q.x,
        t = e.p2.y - q.y;
      e = this.p2.y - this.p1.y;
      var f = -(this.p2.x - this.p1.x),
        a = 100 * Number.MIN_VALUE,
        d = -(r * e + t * f);
      if (d > a) {
        var y = q.x - this.p1.x,
          z = q.y - this.p1.y;
        q = y * e + z * f;
        if (0 <= q && q <= v * d && (v = -r * z + t * y, -a * d <= v && v <= d * (1 + a))) return v = Math.sqrt(e * e + f * f), c[0] = q / d, k.Set(e / v, f / v), !0;
      }
      return !1;
    };
    R.prototype.Extend = function (c) {
      this.ExtendForward(c);
      this.ExtendBackward(c);
    };
    R.prototype.ExtendForward = function (c) {
      var k = this.p2.x - this.p1.x,
        e = this.p2.y - this.p1.y;
      c = Math.min(0 < k ? (c.upperBound.x - this.p1.x) / k : 0 > k ? (c.lowerBound.x - this.p1.x) / k : Number.POSITIVE_INFINITY, 0 < e ? (c.upperBound.y - this.p1.y) / e : 0 > e ? (c.lowerBound.y - this.p1.y) / e : Number.POSITIVE_INFINITY);
      this.p2.x = this.p1.x + k * c;
      this.p2.y = this.p1.y + e * c;
    };
    R.prototype.ExtendBackward = function (c) {
      var k = -this.p2.x + this.p1.x,
        e = -this.p2.y + this.p1.y;
      c = Math.min(0 < k ? (c.upperBound.x - this.p2.x) / k : 0 > k ? (c.lowerBound.x - this.p2.x) / k : Number.POSITIVE_INFINITY, 0 < e ? (c.upperBound.y - this.p2.y) / e : 0 > e ? (c.lowerBound.y - this.p2.y) / e : Number.POSITIVE_INFINITY);
      this.p1.x = this.p2.x + k * c;
      this.p1.y = this.p2.y + e * c;
    };
    e.b2SeparationFunction = function () {
      this.m_localPoint = new m();
      this.m_axis = new m();
    };
    e.prototype.Initialize = function (c, k, v, r, f) {
      this.m_proxyA = k;
      this.m_proxyB = r;
      k = parseInt(c.count);
      p.b2Assert(0 < k && 3 > k);
      if (1 == k) {
        this.m_type = e.e_points;
        var q = this.m_proxyA.GetVertex(c.indexA[0]);
        var t = this.m_proxyB.GetVertex(c.indexB[0]);
        var a = q;
        var d = v.R;
        q = v.position.x + (d.col1.x * a.x + d.col2.x * a.y);
        v = v.position.y + (d.col1.y * a.x + d.col2.y * a.y);
        a = t;
        d = f.R;
        t = f.position.x + (d.col1.x * a.x + d.col2.x * a.y);
        f = f.position.y + (d.col1.y * a.x + d.col2.y * a.y);
        this.m_axis.x = t - q;
        this.m_axis.y = f - v;
        this.m_axis.Normalize();
      } else if (c.indexB[0] == c.indexB[1]) this.m_type = e.e_faceA, k = this.m_proxyA.GetVertex(c.indexA[0]), r = this.m_proxyA.GetVertex(c.indexA[1]), t = this.m_proxyB.GetVertex(c.indexB[0]), this.m_localPoint.x = .5 * (k.x + r.x), this.m_localPoint.y = .5 * (k.y + r.y), this.m_axis = h.CrossVF(h.SubtractVV(r, k), 1), this.m_axis.Normalize(), a = this.m_axis, d = v.R, k = d.col1.x * a.x + d.col2.x * a.y, r = d.col1.y * a.x + d.col2.y * a.y, a = this.m_localPoint, d = v.R, q = v.position.x + (d.col1.x * a.x + d.col2.x * a.y), v = v.position.y + (d.col1.y * a.x + d.col2.y * a.y), a = t, d = f.R, t = f.position.x + (d.col1.x * a.x + d.col2.x * a.y), f = f.position.y + (d.col1.y * a.x + d.col2.y * a.y), 0 > (t - q) * k + (f - v) * r && this.m_axis.NegativeSelf();else if (c.indexA[0] == c.indexA[0]) this.m_type = e.e_faceB, d = this.m_proxyB.GetVertex(c.indexB[0]), a = this.m_proxyB.GetVertex(c.indexB[1]), q = this.m_proxyA.GetVertex(c.indexA[0]), this.m_localPoint.x = .5 * (d.x + a.x), this.m_localPoint.y = .5 * (d.y + a.y), this.m_axis = h.CrossVF(h.SubtractVV(a, d), 1), this.m_axis.Normalize(), a = this.m_axis, d = f.R, k = d.col1.x * a.x + d.col2.x * a.y, r = d.col1.y * a.x + d.col2.y * a.y, a = this.m_localPoint, d = f.R, t = f.position.x + (d.col1.x * a.x + d.col2.x * a.y), f = f.position.y + (d.col1.y * a.x + d.col2.y * a.y), a = q, d = v.R, q = v.position.x + (d.col1.x * a.x + d.col2.x * a.y), v = v.position.y + (d.col1.y * a.x + d.col2.y * a.y), 0 > (q - t) * k + (v - f) * r && this.m_axis.NegativeSelf();else {
        k = this.m_proxyA.GetVertex(c.indexA[0]);
        r = this.m_proxyA.GetVertex(c.indexA[1]);
        d = this.m_proxyB.GetVertex(c.indexB[0]);
        a = this.m_proxyB.GetVertex(c.indexB[1]);
        h.MulX(v, q);
        q = h.MulMV(v.R, h.SubtractVV(r, k));
        h.MulX(f, t);
        c = h.MulMV(f.R, h.SubtractVV(a, d));
        f = q.x * q.x + q.y * q.y;
        t = c.x * c.x + c.y * c.y;
        var y = h.SubtractVV(c, q);
        v = q.x * y.x + q.y * y.y;
        y = c.x * y.x + c.y * y.y;
        q = q.x * c.x + q.y * c.y;
        var z = f * t - q * q;
        c = 0;
        0 != z && (c = h.Clamp((q * y - v * t) / z, 0, 1));
        0 > (q * c + y) / t && (c = h.Clamp((q - v) / f, 0, 1));
        q = new m();
        q.x = k.x + c * (r.x - k.x);
        q.y = k.y + c * (r.y - k.y);
        t = new m();
        t.x = d.x + c * (a.x - d.x);
        t.y = d.y + c * (a.y - d.y);
        0 == c || 1 == c ? (this.m_type = e.e_faceB, this.m_axis = h.CrossVF(h.SubtractVV(a, d), 1), this.m_axis.Normalize(), this.m_localPoint = t) : (this.m_type = e.e_faceA, this.m_axis = h.CrossVF(h.SubtractVV(r, k), 1), this.m_localPoint = q);
        0 > c && this.m_axis.NegativeSelf();
      }
    };
    e.prototype.Evaluate = function (c, k) {
      var q;
      switch (this.m_type) {
        case e.e_points:
          var v = h.MulTMV(c.R, this.m_axis);
          var r = h.MulTMV(k.R, this.m_axis.GetNegative());
          v = this.m_proxyA.GetSupportVertex(v);
          r = this.m_proxyB.GetSupportVertex(r);
          c = h.MulX(c, v);
          k = h.MulX(k, r);
          return q = (k.x - c.x) * this.m_axis.x + (k.y - c.y) * this.m_axis.y;
        case e.e_faceA:
          return q = h.MulMV(c.R, this.m_axis), c = h.MulX(c, this.m_localPoint), r = h.MulTMV(k.R, q.GetNegative()), r = this.m_proxyB.GetSupportVertex(r), k = h.MulX(k, r), q = (k.x - c.x) * q.x + (k.y - c.y) * q.y;
        case e.e_faceB:
          return q = h.MulMV(k.R, this.m_axis), k = h.MulX(k, this.m_localPoint), v = h.MulTMV(c.R, q.GetNegative()), v = this.m_proxyA.GetSupportVertex(v), c = h.MulX(c, v), q = (c.x - k.x) * q.x + (c.y - k.y) * q.y;
        default:
          return p.b2Assert(!1), 0;
      }
    };
    l.postDefs.push(function () {
      l.Collision.b2SeparationFunction.e_points = 1;
      l.Collision.b2SeparationFunction.e_faceA = 2;
      l.Collision.b2SeparationFunction.e_faceB = 4;
    });
    r.b2Simplex = function () {
      this.m_v1 = new f();
      this.m_v2 = new f();
      this.m_v3 = new f();
      this.m_vertices = new D(3);
    };
    r.prototype.b2Simplex = function () {
      this.m_vertices[0] = this.m_v1;
      this.m_vertices[1] = this.m_v2;
      this.m_vertices[2] = this.m_v3;
    };
    r.prototype.ReadCache = function (c, k, e, v, r) {
      p.b2Assert(0 <= c.count && 3 >= c.count);
      this.m_count = c.count;
      for (var q = this.m_vertices, f = 0; f < this.m_count; f++) {
        var t = q[f];
        t.indexA = c.indexA[f];
        t.indexB = c.indexB[f];
        var a = k.GetVertex(t.indexA);
        var d = v.GetVertex(t.indexB);
        t.wA = h.MulX(e, a);
        t.wB = h.MulX(r, d);
        t.w = h.SubtractVV(t.wB, t.wA);
        t.a = 0;
      }
      1 < this.m_count && (c = c.metric, a = this.GetMetric(), a < .5 * c || 2 * c < a || a < Number.MIN_VALUE) && (this.m_count = 0);
      0 == this.m_count && (t = q[0], t.indexA = 0, t.indexB = 0, a = k.GetVertex(0), d = v.GetVertex(0), t.wA = h.MulX(e, a), t.wB = h.MulX(r, d), t.w = h.SubtractVV(t.wB, t.wA), this.m_count = 1);
    };
    r.prototype.WriteCache = function (c) {
      c.metric = this.GetMetric();
      c.count = l.parseUInt(this.m_count);
      for (var k = this.m_vertices, e = 0; e < this.m_count; e++) c.indexA[e] = l.parseUInt(k[e].indexA), c.indexB[e] = l.parseUInt(k[e].indexB);
    };
    r.prototype.GetSearchDirection = function () {
      switch (this.m_count) {
        case 1:
          return this.m_v1.w.GetNegative();
        case 2:
          var c = h.SubtractVV(this.m_v2.w, this.m_v1.w);
          return 0 < h.CrossVV(c, this.m_v1.w.GetNegative()) ? h.CrossFV(1, c) : h.CrossVF(c, 1);
        default:
          return p.b2Assert(!1), new m();
      }
    };
    r.prototype.GetClosestPoint = function () {
      switch (this.m_count) {
        case 0:
          return p.b2Assert(!1), new m();
        case 1:
          return this.m_v1.w;
        case 2:
          return new m(this.m_v1.a * this.m_v1.w.x + this.m_v2.a * this.m_v2.w.x, this.m_v1.a * this.m_v1.w.y + this.m_v2.a * this.m_v2.w.y);
        default:
          return p.b2Assert(!1), new m();
      }
    };
    r.prototype.GetWitnessPoints = function (c, k) {
      switch (this.m_count) {
        case 0:
          p.b2Assert(!1);
          break;
        case 1:
          c.SetV(this.m_v1.wA);
          k.SetV(this.m_v1.wB);
          break;
        case 2:
          c.x = this.m_v1.a * this.m_v1.wA.x + this.m_v2.a * this.m_v2.wA.x;
          c.y = this.m_v1.a * this.m_v1.wA.y + this.m_v2.a * this.m_v2.wA.y;
          k.x = this.m_v1.a * this.m_v1.wB.x + this.m_v2.a * this.m_v2.wB.x;
          k.y = this.m_v1.a * this.m_v1.wB.y + this.m_v2.a * this.m_v2.wB.y;
          break;
        case 3:
          k.x = c.x = this.m_v1.a * this.m_v1.wA.x + this.m_v2.a * this.m_v2.wA.x + this.m_v3.a * this.m_v3.wA.x;
          k.y = c.y = this.m_v1.a * this.m_v1.wA.y + this.m_v2.a * this.m_v2.wA.y + this.m_v3.a * this.m_v3.wA.y;
          break;
        default:
          p.b2Assert(!1);
      }
    };
    r.prototype.GetMetric = function () {
      switch (this.m_count) {
        case 0:
          return p.b2Assert(!1), 0;
        case 1:
          return 0;
        case 2:
          return h.SubtractVV(this.m_v1.w, this.m_v2.w).Length();
        case 3:
          return h.CrossVV(h.SubtractVV(this.m_v2.w, this.m_v1.w), h.SubtractVV(this.m_v3.w, this.m_v1.w));
        default:
          return p.b2Assert(!1), 0;
      }
    };
    r.prototype.Solve2 = function () {
      var c = this.m_v1.w,
        k = this.m_v2.w,
        e = h.SubtractVV(k, c);
      c = -(c.x * e.x + c.y * e.y);
      0 >= c ? this.m_count = this.m_v1.a = 1 : (k = k.x * e.x + k.y * e.y, 0 >= k ? (this.m_count = this.m_v2.a = 1, this.m_v1.Set(this.m_v2)) : (e = 1 / (k + c), this.m_v1.a = k * e, this.m_v2.a = c * e, this.m_count = 2));
    };
    r.prototype.Solve3 = function () {
      var c = this.m_v1.w,
        k = this.m_v2.w,
        e = this.m_v3.w,
        v = h.SubtractVV(k, c),
        r = h.Dot(c, v),
        f = h.Dot(k, v);
      r = -r;
      var a = h.SubtractVV(e, c),
        d = h.Dot(c, a),
        y = h.Dot(e, a);
      d = -d;
      var z = h.SubtractVV(e, k),
        m = h.Dot(k, z);
      z = h.Dot(e, z);
      m = -m;
      a = h.CrossVV(v, a);
      v = a * h.CrossVV(k, e);
      e = a * h.CrossVV(e, c);
      c = a * h.CrossVV(c, k);
      0 >= r && 0 >= d ? this.m_count = this.m_v1.a = 1 : 0 < f && 0 < r && 0 >= c ? (y = 1 / (f + r), this.m_v1.a = f * y, this.m_v2.a = r * y, this.m_count = 2) : 0 < y && 0 < d && 0 >= e ? (f = 1 / (y + d), this.m_v1.a = y * f, this.m_v3.a = d * f, this.m_count = 2, this.m_v2.Set(this.m_v3)) : 0 >= f && 0 >= m ? (this.m_count = this.m_v2.a = 1, this.m_v1.Set(this.m_v2)) : 0 >= y && 0 >= z ? (this.m_count = this.m_v3.a = 1, this.m_v1.Set(this.m_v3)) : 0 < z && 0 < m && 0 >= v ? (f = 1 / (z + m), this.m_v2.a = z * f, this.m_v3.a = m * f, this.m_count = 2, this.m_v1.Set(this.m_v3)) : (f = 1 / (v + e + c), this.m_v1.a = v * f, this.m_v2.a = e * f, this.m_v3.a = c * f, this.m_count = 3);
    };
    F.b2SimplexCache = function () {
      this.indexA = new M(3);
      this.indexB = new M(3);
    };
    f.b2SimplexVertex = function () {};
    f.prototype.Set = function (c) {
      this.wA.SetV(c.wA);
      this.wB.SetV(c.wB);
      this.w.SetV(c.w);
      this.a = c.a;
      this.indexA = c.indexA;
      this.indexB = c.indexB;
    };
    y.b2TimeOfImpact = function () {};
    y.TimeOfImpact = function (c) {
      ++y.b2_toiCalls;
      var k = c.proxyA,
        e = c.proxyB,
        v = c.sweepA,
        r = c.sweepB;
      p.b2Assert(v.t0 == r.t0);
      p.b2Assert(1 - v.t0 > Number.MIN_VALUE);
      var f = k.m_radius + e.m_radius;
      c = c.tolerance;
      var q = 0,
        a = 0,
        d = 0;
      y.s_cache.count = 0;
      for (y.s_distanceInput.useRadii = !1;;) {
        v.GetTransform(y.s_xfA, q);
        r.GetTransform(y.s_xfB, q);
        y.s_distanceInput.proxyA = k;
        y.s_distanceInput.proxyB = e;
        y.s_distanceInput.transformA = y.s_xfA;
        y.s_distanceInput.transformB = y.s_xfB;
        S.Distance(y.s_distanceOutput, y.s_cache, y.s_distanceInput);
        if (0 >= y.s_distanceOutput.distance) {
          q = 1;
          break;
        }
        y.s_fcn.Initialize(y.s_cache, k, y.s_xfA, e, y.s_xfB);
        var z = y.s_fcn.Evaluate(y.s_xfA, y.s_xfB);
        if (0 >= z) {
          q = 1;
          break;
        }
        0 == a && (d = z > f ? h.Max(f - c, .75 * f) : h.Max(z - c, .02 * f));
        if (z - d < .5 * c) {
          if (0 == a) {
            q = 1;
            break;
          }
          break;
        }
        var m = q,
          F = q,
          b = 1;
        v.GetTransform(y.s_xfA, b);
        r.GetTransform(y.s_xfB, b);
        var N = y.s_fcn.Evaluate(y.s_xfA, y.s_xfB);
        if (N >= d) {
          q = 1;
          break;
        }
        for (var g = 0;;) {
          var n = g & 1 ? F + (d - z) * (b - F) / (N - z) : .5 * (F + b);
          v.GetTransform(y.s_xfA, n);
          r.GetTransform(y.s_xfB, n);
          var w = y.s_fcn.Evaluate(y.s_xfA, y.s_xfB);
          if (h.Abs(w - d) < .025 * c) {
            m = n;
            break;
          }
          w > d ? (F = n, z = w) : (b = n, N = w);
          ++g;
          ++y.b2_toiRootIters;
          if (50 == g) break;
        }
        y.b2_toiMaxRootIters = h.Max(y.b2_toiMaxRootIters, g);
        if (m < (1 + 100 * Number.MIN_VALUE) * q) break;
        q = m;
        a++;
        ++y.b2_toiIters;
        if (1E3 == a) break;
      }
      y.b2_toiMaxIters = h.Max(y.b2_toiMaxIters, a);
      return q;
    };
    l.postDefs.push(function () {
      l.Collision.b2TimeOfImpact.b2_toiCalls = 0;
      l.Collision.b2TimeOfImpact.b2_toiIters = 0;
      l.Collision.b2TimeOfImpact.b2_toiMaxIters = 0;
      l.Collision.b2TimeOfImpact.b2_toiRootIters = 0;
      l.Collision.b2TimeOfImpact.b2_toiMaxRootIters = 0;
      l.Collision.b2TimeOfImpact.s_cache = new F();
      l.Collision.b2TimeOfImpact.s_distanceInput = new T();
      l.Collision.b2TimeOfImpact.s_xfA = new u();
      l.Collision.b2TimeOfImpact.s_xfB = new u();
      l.Collision.b2TimeOfImpact.s_fcn = new e();
      l.Collision.b2TimeOfImpact.s_distanceOutput = new d();
    });
    z.b2TOIInput = function () {
      this.proxyA = new P();
      this.proxyB = new P();
      this.sweepA = new g();
      this.sweepB = new g();
    };
    N.b2WorldManifold = function () {
      this.m_normal = new m();
    };
    N.prototype.b2WorldManifold = function () {
      this.m_points = new D(p.b2_maxManifoldPoints);
      for (var c = 0; c < p.b2_maxManifoldPoints; c++) this.m_points[c] = new m();
    };
    N.prototype.Initialize = function (c, k, e, v, r) {
      void 0 === e && (e = 0);
      void 0 === r && (r = 0);
      if (0 != c.m_pointCount) switch (c.m_type) {
        case B.e_circles:
          var f = k.R;
          var q = c.m_localPoint;
          var a = k.position.x + f.col1.x * q.x + f.col2.x * q.y;
          k = k.position.y + f.col1.y * q.x + f.col2.y * q.y;
          f = v.R;
          q = c.m_points[0].m_localPoint;
          c = v.position.x + f.col1.x * q.x + f.col2.x * q.y;
          v = v.position.y + f.col1.y * q.x + f.col2.y * q.y;
          q = c - a;
          f = v - k;
          var d = q * q + f * f;
          d > Number.MIN_VALUE * Number.MIN_VALUE ? (d = Math.sqrt(d), this.m_normal.x = q / d, this.m_normal.y = f / d) : (this.m_normal.x = 1, this.m_normal.y = 0);
          q = k + e * this.m_normal.y;
          v -= r * this.m_normal.y;
          this.m_points[0].x = .5 * (a + e * this.m_normal.x + (c - r * this.m_normal.x));
          this.m_points[0].y = .5 * (q + v);
          break;
        case B.e_faceA:
          f = k.R;
          q = c.m_localPlaneNormal;
          d = f.col1.x * q.x + f.col2.x * q.y;
          var t = f.col1.y * q.x + f.col2.y * q.y;
          f = k.R;
          q = c.m_localPoint;
          var y = k.position.x + f.col1.x * q.x + f.col2.x * q.y;
          var z = k.position.y + f.col1.y * q.x + f.col2.y * q.y;
          this.m_normal.x = d;
          this.m_normal.y = t;
          for (a = 0; a < c.m_pointCount; a++) {
            f = v.R;
            q = c.m_points[a].m_localPoint;
            var m = v.position.x + f.col1.x * q.x + f.col2.x * q.y;
            q = v.position.y + f.col1.y * q.x + f.col2.y * q.y;
            this.m_points[a].x = m + .5 * (e - (m - y) * d - (q - z) * t - r) * d;
            this.m_points[a].y = q + .5 * (e - (m - y) * d - (q - z) * t - r) * t;
          }
          break;
        case B.e_faceB:
          for (f = v.R, q = c.m_localPlaneNormal, d = f.col1.x * q.x + f.col2.x * q.y, t = f.col1.y * q.x + f.col2.y * q.y, f = v.R, q = c.m_localPoint, y = v.position.x + f.col1.x * q.x + f.col2.x * q.y, z = v.position.y + f.col1.y * q.x + f.col2.y * q.y, this.m_normal.x = -d, this.m_normal.y = -t, a = 0; a < c.m_pointCount; a++) f = k.R, q = c.m_points[a].m_localPoint, m = k.position.x + f.col1.x * q.x + f.col2.x * q.y, q = k.position.y + f.col1.y * q.x + f.col2.y * q.y, this.m_points[a].x = m + .5 * (r - (m - y) * d - (q - z) * t - e) * d, this.m_points[a].y = q + .5 * (r - (m - y) * d - (q - z) * t - e) * t;
      }
    };
    c.ClipVertex = function () {
      this.v = new m();
      this.id = new A();
    };
    c.prototype.Set = function (c) {
      this.v.SetV(c.v);
      this.id.Set(c.id);
    };
    k.Features = function () {};
    Object.defineProperty(k.prototype, "referenceEdge", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._referenceEdge;
      }
    });
    Object.defineProperty(k.prototype, "referenceEdge", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._referenceEdge = c;
        this._m_id._key = this._m_id._key & 4294967040 | this._referenceEdge & 255;
      }
    });
    Object.defineProperty(k.prototype, "incidentEdge", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._incidentEdge;
      }
    });
    Object.defineProperty(k.prototype, "incidentEdge", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._incidentEdge = c;
        this._m_id._key = this._m_id._key & 4294902015 | this._incidentEdge << 8 & 65280;
      }
    });
    Object.defineProperty(k.prototype, "incidentVertex", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._incidentVertex;
      }
    });
    Object.defineProperty(k.prototype, "incidentVertex", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._incidentVertex = c;
        this._m_id._key = this._m_id._key & 4278255615 | this._incidentVertex << 16 & 16711680;
      }
    });
    Object.defineProperty(k.prototype, "flip", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._flip;
      }
    });
    Object.defineProperty(k.prototype, "flip", {
      enumerable: !1,
      configurable: !0,
      set: function (c) {
        void 0 === c && (c = 0);
        this._flip = c;
        this._m_id._key = this._m_id._key & 16777215 | this._flip << 24 & 4278190080;
      }
    });
  })();
  (function () {
    var a = l.Common.b2Settings,
      b = l.Collision.Shapes.b2CircleShape,
      n = l.Collision.Shapes.b2EdgeChainDef,
      p = l.Collision.Shapes.b2EdgeShape,
      h = l.Collision.Shapes.b2MassData,
      g = l.Collision.Shapes.b2PolygonShape,
      u = l.Collision.Shapes.b2Shape,
      m = l.Common.Math.b2Mat22,
      w = l.Common.Math.b2Math,
      O = l.Common.Math.b2Transform,
      K = l.Common.Math.b2Vec2,
      G = l.Collision.b2Distance,
      A = l.Collision.b2DistanceInput,
      x = l.Collision.b2DistanceOutput,
      S = l.Collision.b2DistanceProxy,
      T = l.Collision.b2SimplexCache;
    l.inherit(b, l.Collision.Shapes.b2Shape);
    b.prototype.__super = l.Collision.Shapes.b2Shape.prototype;
    b.b2CircleShape = function () {
      l.Collision.Shapes.b2Shape.b2Shape.apply(this, arguments);
      this.m_p = new K();
    };
    b.prototype.Copy = function () {
      var a = new b();
      a.Set(this);
      return a;
    };
    b.prototype.Set = function (a) {
      this.__super.Set.call(this, a);
      l.is(a, b) && this.m_p.SetV((a instanceof b ? a : null).m_p);
    };
    b.prototype.TestPoint = function (a, m) {
      var d = a.R,
        b = a.position.x + (d.col1.x * this.m_p.x + d.col2.x * this.m_p.y);
      a = a.position.y + (d.col1.y * this.m_p.x + d.col2.y * this.m_p.y);
      b = m.x - b;
      a = m.y - a;
      return b * b + a * a <= this.m_radius * this.m_radius;
    };
    b.prototype.RayCast = function (a, m, b) {
      var d = b.R,
        p = m.p1.x - (b.position.x + (d.col1.x * this.m_p.x + d.col2.x * this.m_p.y));
      b = m.p1.y - (b.position.y + (d.col1.y * this.m_p.x + d.col2.y * this.m_p.y));
      d = m.p2.x - m.p1.x;
      var h = m.p2.y - m.p1.y,
        g = p * d + b * h,
        n = d * d + h * h,
        w = g * g - n * (p * p + b * b - this.m_radius * this.m_radius);
      if (0 > w || n < Number.MIN_VALUE) return !1;
      g = -(g + Math.sqrt(w));
      return 0 <= g && g <= m.maxFraction * n ? (g /= n, a.fraction = g, a.normal.x = p + g * d, a.normal.y = b + g * h, a.normal.Normalize(), !0) : !1;
    };
    b.prototype.ComputeAABB = function (a, m) {
      var d = m.R,
        b = m.position.x + (d.col1.x * this.m_p.x + d.col2.x * this.m_p.y);
      m = m.position.y + (d.col1.y * this.m_p.x + d.col2.y * this.m_p.y);
      a.lowerBound.Set(b - this.m_radius, m - this.m_radius);
      a.upperBound.Set(b + this.m_radius, m + this.m_radius);
    };
    b.prototype.ComputeMass = function (d, m) {
      void 0 === m && (m = 0);
      d.mass = m * a.b2_pi * this.m_radius * this.m_radius;
      d.center.SetV(this.m_p);
      d.I = d.mass * (.5 * this.m_radius * this.m_radius + (this.m_p.x * this.m_p.x + this.m_p.y * this.m_p.y));
    };
    b.prototype.ComputeSubmergedArea = function (a, m, b, p) {
      void 0 === m && (m = 0);
      b = w.MulX(b, this.m_p);
      var d = -(w.Dot(a, b) - m);
      if (d < -this.m_radius + Number.MIN_VALUE) return 0;
      if (d > this.m_radius) return p.SetV(b), Math.PI * this.m_radius * this.m_radius;
      m = this.m_radius * this.m_radius;
      var h = d * d;
      d = m * (Math.asin(d / this.m_radius) + Math.PI / 2) + d * Math.sqrt(m - h);
      m = -2 / 3 * Math.pow(m - h, 1.5) / d;
      p.x = b.x + a.x * m;
      p.y = b.y + a.y * m;
      return d;
    };
    b.prototype.GetLocalPosition = function () {
      return this.m_p;
    };
    b.prototype.SetLocalPosition = function (a) {
      this.m_p.SetV(a);
    };
    b.prototype.GetRadius = function () {
      return this.m_radius;
    };
    b.prototype.SetRadius = function (a) {
      void 0 === a && (a = 0);
      this.m_radius = a;
    };
    b.prototype.b2CircleShape = function (a) {
      void 0 === a && (a = 0);
      this.__super.b2Shape.call(this);
      this.m_type = u.e_circleShape;
      this.m_radius = a;
    };
    n.b2EdgeChainDef = function () {};
    n.prototype.b2EdgeChainDef = function () {
      this.vertexCount = 0;
      this.isALoop = !0;
      this.vertices = [];
    };
    l.inherit(p, l.Collision.Shapes.b2Shape);
    p.prototype.__super = l.Collision.Shapes.b2Shape.prototype;
    p.b2EdgeShape = function () {
      l.Collision.Shapes.b2Shape.b2Shape.apply(this, arguments);
      this.s_supportVec = new K();
      this.m_v1 = new K();
      this.m_v2 = new K();
      this.m_coreV1 = new K();
      this.m_coreV2 = new K();
      this.m_normal = new K();
      this.m_direction = new K();
      this.m_cornerDir1 = new K();
      this.m_cornerDir2 = new K();
    };
    p.prototype.TestPoint = function () {
      return !1;
    };
    p.prototype.RayCast = function (a, m, b) {
      var d = m.p2.x - m.p1.x,
        p = m.p2.y - m.p1.y;
      var h = b.R;
      var g = b.position.x + (h.col1.x * this.m_v1.x + h.col2.x * this.m_v1.y),
        n = b.position.y + (h.col1.y * this.m_v1.x + h.col2.y * this.m_v1.y),
        w = b.position.y + (h.col1.y * this.m_v2.x + h.col2.y * this.m_v2.y) - n;
      b = -(b.position.x + (h.col1.x * this.m_v2.x + h.col2.x * this.m_v2.y) - g);
      h = 100 * Number.MIN_VALUE;
      var P = -(d * w + p * b);
      if (P > h) {
        g = m.p1.x - g;
        var H = m.p1.y - n;
        n = g * w + H * b;
        if (0 <= n && n <= m.maxFraction * P && (m = -d * H + p * g, -h * P <= m && m <= P * (1 + h))) return a.fraction = n / P, m = Math.sqrt(w * w + b * b), a.normal.x = w / m, a.normal.y = b / m, !0;
      }
      return !1;
    };
    p.prototype.ComputeAABB = function (a, m) {
      var d = m.R,
        b = m.position.x + (d.col1.x * this.m_v1.x + d.col2.x * this.m_v1.y),
        p = m.position.y + (d.col1.y * this.m_v1.x + d.col2.y * this.m_v1.y),
        h = m.position.x + (d.col1.x * this.m_v2.x + d.col2.x * this.m_v2.y);
      m = m.position.y + (d.col1.y * this.m_v2.x + d.col2.y * this.m_v2.y);
      b < h ? (a.lowerBound.x = b, a.upperBound.x = h) : (a.lowerBound.x = h, a.upperBound.x = b);
      p < m ? (a.lowerBound.y = p, a.upperBound.y = m) : (a.lowerBound.y = m, a.upperBound.y = p);
    };
    p.prototype.ComputeMass = function (a) {
      a.mass = 0;
      a.center.SetV(this.m_v1);
      a.I = 0;
    };
    p.prototype.ComputeSubmergedArea = function (a, m, b, p) {
      void 0 === m && (m = 0);
      var d = new K(a.x * m, a.y * m),
        h = w.MulX(b, this.m_v1);
      b = w.MulX(b, this.m_v2);
      var g = w.Dot(a, h) - m;
      a = w.Dot(a, b) - m;
      if (0 < g) {
        if (0 < a) return 0;
        h.x = -a / (g - a) * h.x + g / (g - a) * b.x;
        h.y = -a / (g - a) * h.y + g / (g - a) * b.y;
      } else 0 < a && (b.x = -a / (g - a) * h.x + g / (g - a) * b.x, b.y = -a / (g - a) * h.y + g / (g - a) * b.y);
      p.x = (d.x + h.x + b.x) / 3;
      p.y = (d.y + h.y + b.y) / 3;
      return .5 * ((h.x - d.x) * (b.y - d.y) - (h.y - d.y) * (b.x - d.x));
    };
    p.prototype.GetLength = function () {
      return this.m_length;
    };
    p.prototype.GetVertex1 = function () {
      return this.m_v1;
    };
    p.prototype.GetVertex2 = function () {
      return this.m_v2;
    };
    p.prototype.GetCoreVertex1 = function () {
      return this.m_coreV1;
    };
    p.prototype.GetCoreVertex2 = function () {
      return this.m_coreV2;
    };
    p.prototype.GetNormalVector = function () {
      return this.m_normal;
    };
    p.prototype.GetDirectionVector = function () {
      return this.m_direction;
    };
    p.prototype.GetCorner1Vector = function () {
      return this.m_cornerDir1;
    };
    p.prototype.GetCorner2Vector = function () {
      return this.m_cornerDir2;
    };
    p.prototype.Corner1IsConvex = function () {
      return this.m_cornerConvex1;
    };
    p.prototype.Corner2IsConvex = function () {
      return this.m_cornerConvex2;
    };
    p.prototype.GetFirstVertex = function (a) {
      var d = a.R;
      return new K(a.position.x + (d.col1.x * this.m_coreV1.x + d.col2.x * this.m_coreV1.y), a.position.y + (d.col1.y * this.m_coreV1.x + d.col2.y * this.m_coreV1.y));
    };
    p.prototype.GetNextEdge = function () {
      return this.m_nextEdge;
    };
    p.prototype.GetPrevEdge = function () {
      return this.m_prevEdge;
    };
    p.prototype.Support = function (a, m, b) {
      void 0 === m && (m = 0);
      void 0 === b && (b = 0);
      var d = a.R,
        h = a.position.x + (d.col1.x * this.m_coreV1.x + d.col2.x * this.m_coreV1.y),
        p = a.position.y + (d.col1.y * this.m_coreV1.x + d.col2.y * this.m_coreV1.y),
        g = a.position.x + (d.col1.x * this.m_coreV2.x + d.col2.x * this.m_coreV2.y);
      a = a.position.y + (d.col1.y * this.m_coreV2.x + d.col2.y * this.m_coreV2.y);
      h * m + p * b > g * m + a * b ? (this.s_supportVec.x = h, this.s_supportVec.y = p) : (this.s_supportVec.x = g, this.s_supportVec.y = a);
      return this.s_supportVec;
    };
    p.prototype.b2EdgeShape = function (d, m) {
      this.__super.b2Shape.call(this);
      this.m_type = u.e_edgeShape;
      this.m_nextEdge = this.m_prevEdge = null;
      this.m_v1 = d;
      this.m_v2 = m;
      this.m_direction.Set(this.m_v2.x - this.m_v1.x, this.m_v2.y - this.m_v1.y);
      this.m_length = this.m_direction.Normalize();
      this.m_normal.Set(this.m_direction.y, -this.m_direction.x);
      this.m_coreV1.Set(-a.b2_toiSlop * (this.m_normal.x - this.m_direction.x) + this.m_v1.x, -a.b2_toiSlop * (this.m_normal.y - this.m_direction.y) + this.m_v1.y);
      this.m_coreV2.Set(-a.b2_toiSlop * (this.m_normal.x + this.m_direction.x) + this.m_v2.x, -a.b2_toiSlop * (this.m_normal.y + this.m_direction.y) + this.m_v2.y);
      this.m_cornerDir1 = this.m_normal;
      this.m_cornerDir2.Set(-this.m_normal.x, -this.m_normal.y);
    };
    p.prototype.SetPrevEdge = function (a, m, b, h) {
      this.m_prevEdge = a;
      this.m_coreV1 = m;
      this.m_cornerDir1 = b;
      this.m_cornerConvex1 = h;
    };
    p.prototype.SetNextEdge = function (a, m, b, h) {
      this.m_nextEdge = a;
      this.m_coreV2 = m;
      this.m_cornerDir2 = b;
      this.m_cornerConvex2 = h;
    };
    h.b2MassData = function () {
      this.mass = 0;
      this.center = new K(0, 0);
      this.I = 0;
    };
    l.inherit(g, l.Collision.Shapes.b2Shape);
    g.prototype.__super = l.Collision.Shapes.b2Shape.prototype;
    g.b2PolygonShape = function () {
      l.Collision.Shapes.b2Shape.b2Shape.apply(this, arguments);
    };
    g.prototype.Copy = function () {
      var a = new g();
      a.Set(this);
      return a;
    };
    g.prototype.Set = function (a) {
      this.__super.Set.call(this, a);
      if (l.is(a, g)) {
        a = a instanceof g ? a : null;
        this.m_centroid.SetV(a.m_centroid);
        this.m_vertexCount = a.m_vertexCount;
        this.Reserve(this.m_vertexCount);
        for (var d = 0; d < this.m_vertexCount; d++) this.m_vertices[d].SetV(a.m_vertices[d]), this.m_normals[d].SetV(a.m_normals[d]);
      }
    };
    g.prototype.SetAsArray = function (a, m) {
      void 0 === m && (m = 0);
      var d = new D(),
        b;
      for (b = 0; b < a.length; ++b) {
        var h = a[b];
        d.push(h);
      }
      this.SetAsVector(d, m);
    };
    g.AsArray = function (a, m) {
      void 0 === m && (m = 0);
      var d = new g();
      d.SetAsArray(a, m);
      return d;
    };
    g.prototype.SetAsVector = function (d, m) {
      void 0 === m && (m = 0);
      0 == m && (m = d.length);
      a.b2Assert(2 <= m);
      this.m_vertexCount = m;
      this.Reserve(m);
      for (m = 0; m < this.m_vertexCount; m++) this.m_vertices[m].SetV(d[m]);
      for (m = 0; m < this.m_vertexCount; ++m) {
        d = parseInt(m);
        var b = parseInt(m + 1 < this.m_vertexCount ? m + 1 : 0);
        d = w.SubtractVV(this.m_vertices[b], this.m_vertices[d]);
        a.b2Assert(d.LengthSquared() > Number.MIN_VALUE);
        this.m_normals[m].SetV(w.CrossVF(d, 1));
        this.m_normals[m].Normalize();
      }
      this.m_centroid = g.ComputeCentroid(this.m_vertices, this.m_vertexCount);
    };
    g.AsVector = function (a, m) {
      void 0 === m && (m = 0);
      var d = new g();
      d.SetAsVector(a, m);
      return d;
    };
    g.prototype.SetAsBox = function (a, m) {
      void 0 === a && (a = 0);
      void 0 === m && (m = 0);
      this.m_vertexCount = 4;
      this.Reserve(4);
      this.m_vertices[0].Set(-a, -m);
      this.m_vertices[1].Set(a, -m);
      this.m_vertices[2].Set(a, m);
      this.m_vertices[3].Set(-a, m);
      this.m_normals[0].Set(0, -1);
      this.m_normals[1].Set(1, 0);
      this.m_normals[2].Set(0, 1);
      this.m_normals[3].Set(-1, 0);
      this.m_centroid.SetZero();
    };
    g.AsBox = function (a, m) {
      void 0 === a && (a = 0);
      void 0 === m && (m = 0);
      var d = new g();
      d.SetAsBox(a, m);
      return d;
    };
    g.prototype.SetAsOrientedBox = function (a, m, b, h) {
      void 0 === a && (a = 0);
      void 0 === m && (m = 0);
      void 0 === b && (b = null);
      void 0 === h && (h = 0);
      this.m_vertexCount = 4;
      this.Reserve(4);
      this.m_vertices[0].Set(-a, -m);
      this.m_vertices[1].Set(a, -m);
      this.m_vertices[2].Set(a, m);
      this.m_vertices[3].Set(-a, m);
      this.m_normals[0].Set(0, -1);
      this.m_normals[1].Set(1, 0);
      this.m_normals[2].Set(0, 1);
      this.m_normals[3].Set(-1, 0);
      this.m_centroid = b;
      a = new O();
      a.position = b;
      a.R.Set(h);
      for (b = 0; b < this.m_vertexCount; ++b) this.m_vertices[b] = w.MulX(a, this.m_vertices[b]), this.m_normals[b] = w.MulMV(a.R, this.m_normals[b]);
    };
    g.AsOrientedBox = function (a, m, b, h) {
      void 0 === a && (a = 0);
      void 0 === m && (m = 0);
      void 0 === b && (b = null);
      void 0 === h && (h = 0);
      var d = new g();
      d.SetAsOrientedBox(a, m, b, h);
      return d;
    };
    g.prototype.SetAsEdge = function (a, m) {
      this.m_vertexCount = 2;
      this.Reserve(2);
      this.m_vertices[0].SetV(a);
      this.m_vertices[1].SetV(m);
      this.m_centroid.x = .5 * (a.x + m.x);
      this.m_centroid.y = .5 * (a.y + m.y);
      this.m_normals[0] = w.CrossVF(w.SubtractVV(m, a), 1);
      this.m_normals[0].Normalize();
      this.m_normals[1].x = -this.m_normals[0].x;
      this.m_normals[1].y = -this.m_normals[0].y;
    };
    g.AsEdge = function (a, m) {
      var d = new g();
      d.SetAsEdge(a, m);
      return d;
    };
    g.prototype.TestPoint = function (a, m) {
      var d = a.R;
      var b = m.x - a.position.x;
      a = m.y - a.position.y;
      m = b * d.col1.x + a * d.col1.y;
      for (var h = b * d.col2.x + a * d.col2.y, p = 0; p < this.m_vertexCount; ++p) if (d = this.m_vertices[p], b = m - d.x, a = h - d.y, d = this.m_normals[p], 0 < d.x * b + d.y * a) return !1;
      return !0;
    };
    g.prototype.RayCast = function (a, m, b) {
      var d = 0,
        h = m.maxFraction;
      var p = m.p1.x - b.position.x;
      var g = m.p1.y - b.position.y;
      var n = b.R;
      var w = p * n.col1.x + g * n.col1.y,
        x = p * n.col2.x + g * n.col2.y;
      p = m.p2.x - b.position.x;
      g = m.p2.y - b.position.y;
      n = b.R;
      m = p * n.col1.x + g * n.col1.y - w;
      n = p * n.col2.x + g * n.col2.y - x;
      for (var A = -1, H = 0; H < this.m_vertexCount; ++H) {
        var e = this.m_vertices[H];
        p = e.x - w;
        g = e.y - x;
        e = this.m_normals[H];
        p = e.x * p + e.y * g;
        g = e.x * m + e.y * n;
        if (0 == g) {
          if (0 > p) return !1;
        } else 0 > g && p < d * g ? (d = p / g, A = H) : 0 < g && p < h * g && (h = p / g);
        if (h < d - Number.MIN_VALUE) return !1;
      }
      return 0 <= A ? (a.fraction = d, n = b.R, e = this.m_normals[A], a.normal.x = n.col1.x * e.x + n.col2.x * e.y, a.normal.y = n.col1.y * e.x + n.col2.y * e.y, !0) : !1;
    };
    g.prototype.ComputeAABB = function (a, m) {
      for (var d = m.R, b = this.m_vertices[0], h = m.position.x + (d.col1.x * b.x + d.col2.x * b.y), p = m.position.y + (d.col1.y * b.x + d.col2.y * b.y), g = h, n = p, w = 1; w < this.m_vertexCount; ++w) {
        b = this.m_vertices[w];
        var x = m.position.x + (d.col1.x * b.x + d.col2.x * b.y);
        b = m.position.y + (d.col1.y * b.x + d.col2.y * b.y);
        h = h < x ? h : x;
        p = p < b ? p : b;
        g = g > x ? g : x;
        n = n > b ? n : b;
      }
      a.lowerBound.x = h - this.m_radius;
      a.lowerBound.y = p - this.m_radius;
      a.upperBound.x = g + this.m_radius;
      a.upperBound.y = n + this.m_radius;
    };
    g.prototype.ComputeMass = function (a, m) {
      void 0 === m && (m = 0);
      if (2 == this.m_vertexCount) a.center.x = .5 * (this.m_vertices[0].x + this.m_vertices[1].x), a.center.y = .5 * (this.m_vertices[0].y + this.m_vertices[1].y), a.mass = 0, a.I = 0;else {
        for (var d = 0, b = 0, h = 0, p = 0, g = 1 / 3, n = 0; n < this.m_vertexCount; ++n) {
          var w = this.m_vertices[n],
            x = n + 1 < this.m_vertexCount ? this.m_vertices[parseInt(n + 1)] : this.m_vertices[0],
            A = w.x - 0,
            u = w.y - 0,
            e = x.x - 0,
            r = x.y - 0,
            F = A * r - u * e,
            f = .5 * F;
          h += f;
          d += f * g * (0 + w.x + x.x);
          b += f * g * (0 + w.y + x.y);
          w = A;
          p += F * (g * (.25 * (w * w + e * w + e * e) + (0 * w + 0 * e)) + g * (.25 * (u * u + r * u + r * r) + (0 * u + 0 * r)));
        }
        a.mass = m * h;
        a.center.Set(1 / h * d, 1 / h * b);
        a.I = m * p;
      }
    };
    g.prototype.ComputeSubmergedArea = function (a, m, b, p) {
      void 0 === m && (m = 0);
      var d = w.MulTMV(b.R, a),
        g = m - w.Dot(a, b.position),
        n = new M(),
        x = 0,
        A = -1;
      m = -1;
      var u = !1;
      for (a = 0; a < this.m_vertexCount; ++a) {
        n[a] = w.Dot(d, this.m_vertices[a]) - g;
        var G = n[a] < -Number.MIN_VALUE;
        0 < a && (G ? u || (A = a - 1, x++) : u && (m = a - 1, x++));
        u = G;
      }
      switch (x) {
        case 0:
          return u ? (a = new h(), this.ComputeMass(a, 1), p.SetV(w.MulX(b, a.center)), a.mass) : 0;
        case 1:
          -1 == A ? A = this.m_vertexCount - 1 : m = this.m_vertexCount - 1;
      }
      a = parseInt((A + 1) % this.m_vertexCount);
      d = parseInt((m + 1) % this.m_vertexCount);
      g = (0 - n[A]) / (n[a] - n[A]);
      n = (0 - n[m]) / (n[d] - n[m]);
      A = new K(this.m_vertices[A].x * (1 - g) + this.m_vertices[a].x * g, this.m_vertices[A].y * (1 - g) + this.m_vertices[a].y * g);
      m = new K(this.m_vertices[m].x * (1 - n) + this.m_vertices[d].x * n, this.m_vertices[m].y * (1 - n) + this.m_vertices[d].y * n);
      n = 0;
      g = new K();
      for (x = this.m_vertices[a]; a != d;) a = (a + 1) % this.m_vertexCount, u = a == d ? m : this.m_vertices[a], G = .5 * ((x.x - A.x) * (u.y - A.y) - (x.y - A.y) * (u.x - A.x)), n += G, g.x += G * (A.x + x.x + u.x) / 3, g.y += G * (A.y + x.y + u.y) / 3, x = u;
      g.Multiply(1 / n);
      p.SetV(w.MulX(b, g));
      return n;
    };
    g.prototype.GetVertexCount = function () {
      return this.m_vertexCount;
    };
    g.prototype.GetVertices = function () {
      return this.m_vertices;
    };
    g.prototype.GetNormals = function () {
      return this.m_normals;
    };
    g.prototype.GetSupport = function (a) {
      for (var m = 0, d = this.m_vertices[0].x * a.x + this.m_vertices[0].y * a.y, b = 1; b < this.m_vertexCount; ++b) {
        var h = this.m_vertices[b].x * a.x + this.m_vertices[b].y * a.y;
        h > d && (m = b, d = h);
      }
      return m;
    };
    g.prototype.GetSupportVertex = function (a) {
      for (var m = 0, d = this.m_vertices[0].x * a.x + this.m_vertices[0].y * a.y, b = 1; b < this.m_vertexCount; ++b) {
        var h = this.m_vertices[b].x * a.x + this.m_vertices[b].y * a.y;
        h > d && (m = b, d = h);
      }
      return this.m_vertices[m];
    };
    g.prototype.Validate = function () {
      return !1;
    };
    g.prototype.b2PolygonShape = function () {
      this.__super.b2Shape.call(this);
      this.m_type = u.e_polygonShape;
      this.m_centroid = new K();
      this.m_vertices = new D();
      this.m_normals = new D();
    };
    g.prototype.Reserve = function (a) {
      void 0 === a && (a = 0);
      for (var m = parseInt(this.m_vertices.length); m < a; m++) this.m_vertices[m] = new K(), this.m_normals[m] = new K();
    };
    g.ComputeCentroid = function (a, m) {
      void 0 === m && (m = 0);
      for (var b = new K(), d = 0, h = 1 / 3, g = 0; g < m; ++g) {
        var p = a[g],
          n = g + 1 < m ? a[parseInt(g + 1)] : a[0],
          w = .5 * ((p.x - 0) * (n.y - 0) - (p.y - 0) * (n.x - 0));
        d += w;
        b.x += w * h * (0 + p.x + n.x);
        b.y += w * h * (0 + p.y + n.y);
      }
      b.x *= 1 / d;
      b.y *= 1 / d;
      return b;
    };
    g.ComputeOBB = function (a, m, b) {
      void 0 === b && (b = 0);
      var d,
        h = new D(b + 1);
      for (d = 0; d < b; ++d) h[d] = m[d];
      h[b] = h[0];
      m = Number.MAX_VALUE;
      for (d = 1; d <= b; ++d) {
        var g = h[parseInt(d - 1)],
          p = h[d].x - g.x,
          n = h[d].y - g.y,
          w = Math.sqrt(p * p + n * n);
        p /= w;
        n /= w;
        for (var x = -n, A = p, u = w = Number.MAX_VALUE, e = -Number.MAX_VALUE, r = -Number.MAX_VALUE, F = 0; F < b; ++F) {
          var f = h[F].x - g.x,
            y = h[F].y - g.y,
            z = p * f + n * y;
          f = x * f + A * y;
          z < w && (w = z);
          f < u && (u = f);
          z > e && (e = z);
          f > r && (r = f);
        }
        F = (e - w) * (r - u);
        F < .95 * m && (m = F, a.R.col1.x = p, a.R.col1.y = n, a.R.col2.x = x, a.R.col2.y = A, p = .5 * (w + e), n = .5 * (u + r), x = a.R, a.center.x = g.x + (x.col1.x * p + x.col2.x * n), a.center.y = g.y + (x.col1.y * p + x.col2.y * n), a.extents.x = .5 * (e - w), a.extents.y = .5 * (r - u));
      }
    };
    l.postDefs.push(function () {
      l.Collision.Shapes.b2PolygonShape.s_mat = new m();
    });
    u.b2Shape = function () {};
    u.prototype.Copy = function () {
      return null;
    };
    u.prototype.Set = function (a) {
      this.m_radius = a.m_radius;
    };
    u.prototype.GetType = function () {
      return this.m_type;
    };
    u.prototype.TestPoint = function () {
      return !1;
    };
    u.prototype.RayCast = function () {
      return !1;
    };
    u.prototype.ComputeAABB = function () {};
    u.prototype.ComputeMass = function () {};
    u.prototype.ComputeSubmergedArea = function () {
      return 0;
    };
    u.TestOverlap = function (a, m, b, h) {
      var d = new A();
      d.proxyA = new S();
      d.proxyA.Set(a);
      d.proxyB = new S();
      d.proxyB.Set(b);
      d.transformA = m;
      d.transformB = h;
      d.useRadii = !0;
      a = new T();
      a.count = 0;
      m = new x();
      G.Distance(m, a, d);
      return m.distance < 10 * Number.MIN_VALUE;
    };
    u.prototype.b2Shape = function () {
      this.m_type = u.e_unknownShape;
      this.m_radius = a.b2_linearSlop;
    };
    l.postDefs.push(function () {
      l.Collision.Shapes.b2Shape.e_unknownShape = -1;
      l.Collision.Shapes.b2Shape.e_circleShape = 0;
      l.Collision.Shapes.b2Shape.e_polygonShape = 1;
      l.Collision.Shapes.b2Shape.e_edgeShape = 2;
      l.Collision.Shapes.b2Shape.e_shapeTypeCount = 3;
      l.Collision.Shapes.b2Shape.e_hitCollide = 1;
      l.Collision.Shapes.b2Shape.e_missCollide = 0;
      l.Collision.Shapes.b2Shape.e_startsInsideCollide = -1;
    });
  })();
  (function () {
    var a = l.Common.b2Color,
      b = l.Common.b2Settings,
      n = l.Common.Math.b2Math;
    a.b2Color = function () {
      this._b = this._g = this._r = 0;
    };
    a.prototype.b2Color = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      this._r = l.parseUInt(255 * n.Clamp(a, 0, 1));
      this._g = l.parseUInt(255 * n.Clamp(b, 0, 1));
      this._b = l.parseUInt(255 * n.Clamp(g, 0, 1));
    };
    a.prototype.Set = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      this._r = l.parseUInt(255 * n.Clamp(a, 0, 1));
      this._g = l.parseUInt(255 * n.Clamp(b, 0, 1));
      this._b = l.parseUInt(255 * n.Clamp(g, 0, 1));
    };
    Object.defineProperty(a.prototype, "r", {
      enumerable: !1,
      configurable: !0,
      set: function (a) {
        void 0 === a && (a = 0);
        this._r = l.parseUInt(255 * n.Clamp(a, 0, 1));
      }
    });
    Object.defineProperty(a.prototype, "g", {
      enumerable: !1,
      configurable: !0,
      set: function (a) {
        void 0 === a && (a = 0);
        this._g = l.parseUInt(255 * n.Clamp(a, 0, 1));
      }
    });
    Object.defineProperty(a.prototype, "b", {
      enumerable: !1,
      configurable: !0,
      set: function (a) {
        void 0 === a && (a = 0);
        this._b = l.parseUInt(255 * n.Clamp(a, 0, 1));
      }
    });
    Object.defineProperty(a.prototype, "color", {
      enumerable: !1,
      configurable: !0,
      get: function () {
        return this._r << 16 | this._g << 8 | this._b;
      }
    });
    b.b2Settings = function () {};
    b.b2MixFriction = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return Math.sqrt(a * b);
    };
    b.b2MixRestitution = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return a > b ? a : b;
    };
    b.b2Assert = function (a) {
      if (!a) throw "Assertion Failed";
    };
    l.postDefs.push(function () {
      l.Common.b2Settings.VERSION = "2.1alpha";
      l.Common.b2Settings.USHRT_MAX = 65535;
      l.Common.b2Settings.b2_pi = Math.PI;
      l.Common.b2Settings.b2_maxManifoldPoints = 2;
      l.Common.b2Settings.b2_aabbExtension = .1;
      l.Common.b2Settings.b2_aabbMultiplier = 2;
      l.Common.b2Settings.b2_polygonRadius = 2 * b.b2_linearSlop;
      l.Common.b2Settings.b2_linearSlop = .005;
      l.Common.b2Settings.b2_angularSlop = 2 / 180 * b.b2_pi;
      l.Common.b2Settings.b2_toiSlop = 8 * b.b2_linearSlop;
      l.Common.b2Settings.b2_maxTOIContactsPerIsland = 32;
      l.Common.b2Settings.b2_maxTOIJointsPerIsland = 32;
      l.Common.b2Settings.b2_velocityThreshold = 1;
      l.Common.b2Settings.b2_maxLinearCorrection = .2;
      l.Common.b2Settings.b2_maxAngularCorrection = 8 / 180 * b.b2_pi;
      l.Common.b2Settings.b2_maxTranslation = 2;
      l.Common.b2Settings.b2_maxTranslationSquared = b.b2_maxTranslation * b.b2_maxTranslation;
      l.Common.b2Settings.b2_maxRotation = .5 * b.b2_pi;
      l.Common.b2Settings.b2_maxRotationSquared = b.b2_maxRotation * b.b2_maxRotation;
      l.Common.b2Settings.b2_contactBaumgarte = .2;
      l.Common.b2Settings.b2_timeToSleep = .5;
      l.Common.b2Settings.b2_linearSleepTolerance = .01;
      l.Common.b2Settings.b2_angularSleepTolerance = 2 / 180 * b.b2_pi;
    });
  })();
  (function () {
    var a = l.Common.Math.b2Mat22,
      b = l.Common.Math.b2Mat33,
      n = l.Common.Math.b2Math,
      p = l.Common.Math.b2Sweep,
      h = l.Common.Math.b2Transform,
      g = l.Common.Math.b2Vec2,
      u = l.Common.Math.b2Vec3;
    a.b2Mat22 = function () {
      this.col1 = new g();
      this.col2 = new g();
    };
    a.prototype.b2Mat22 = function () {
      this.SetIdentity();
    };
    a.FromAngle = function (m) {
      void 0 === m && (m = 0);
      var b = new a();
      b.Set(m);
      return b;
    };
    a.FromVV = function (m, b) {
      var g = new a();
      g.SetVV(m, b);
      return g;
    };
    a.prototype.Set = function (a) {
      void 0 === a && (a = 0);
      var m = Math.cos(a);
      a = Math.sin(a);
      this.col1.x = m;
      this.col2.x = -a;
      this.col1.y = a;
      this.col2.y = m;
    };
    a.prototype.SetVV = function (a, b) {
      this.col1.SetV(a);
      this.col2.SetV(b);
    };
    a.prototype.Copy = function () {
      var m = new a();
      m.SetM(this);
      return m;
    };
    a.prototype.SetM = function (a) {
      this.col1.SetV(a.col1);
      this.col2.SetV(a.col2);
    };
    a.prototype.AddM = function (a) {
      this.col1.x += a.col1.x;
      this.col1.y += a.col1.y;
      this.col2.x += a.col2.x;
      this.col2.y += a.col2.y;
    };
    a.prototype.SetIdentity = function () {
      this.col1.x = 1;
      this.col2.x = 0;
      this.col1.y = 0;
      this.col2.y = 1;
    };
    a.prototype.SetZero = function () {
      this.col1.x = 0;
      this.col2.x = 0;
      this.col1.y = 0;
      this.col2.y = 0;
    };
    a.prototype.GetAngle = function () {
      return Math.atan2(this.col1.y, this.col1.x);
    };
    a.prototype.GetInverse = function (a) {
      var m = this.col1.x,
        b = this.col2.x,
        g = this.col1.y,
        h = this.col2.y,
        p = m * h - b * g;
      0 != p && (p = 1 / p);
      a.col1.x = p * h;
      a.col2.x = -p * b;
      a.col1.y = -p * g;
      a.col2.y = p * m;
      return a;
    };
    a.prototype.Solve = function (a, b, g) {
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      var m = this.col1.x,
        h = this.col2.x,
        p = this.col1.y,
        n = this.col2.y,
        w = m * n - h * p;
      0 != w && (w = 1 / w);
      a.x = w * (n * b - h * g);
      a.y = w * (m * g - p * b);
      return a;
    };
    a.prototype.Abs = function () {
      this.col1.Abs();
      this.col2.Abs();
    };
    b.b2Mat33 = function () {
      this.col1 = new u();
      this.col2 = new u();
      this.col3 = new u();
    };
    b.prototype.b2Mat33 = function (a, b, g) {
      void 0 === a && (a = null);
      void 0 === b && (b = null);
      void 0 === g && (g = null);
      a || b || g ? (this.col1.SetV(a), this.col2.SetV(b), this.col3.SetV(g)) : (this.col1.SetZero(), this.col2.SetZero(), this.col3.SetZero());
    };
    b.prototype.SetVVV = function (a, b, g) {
      this.col1.SetV(a);
      this.col2.SetV(b);
      this.col3.SetV(g);
    };
    b.prototype.Copy = function () {
      return new b(this.col1, this.col2, this.col3);
    };
    b.prototype.SetM = function (a) {
      this.col1.SetV(a.col1);
      this.col2.SetV(a.col2);
      this.col3.SetV(a.col3);
    };
    b.prototype.AddM = function (a) {
      this.col1.x += a.col1.x;
      this.col1.y += a.col1.y;
      this.col1.z += a.col1.z;
      this.col2.x += a.col2.x;
      this.col2.y += a.col2.y;
      this.col2.z += a.col2.z;
      this.col3.x += a.col3.x;
      this.col3.y += a.col3.y;
      this.col3.z += a.col3.z;
    };
    b.prototype.SetIdentity = function () {
      this.col1.x = 1;
      this.col2.x = 0;
      this.col3.x = 0;
      this.col1.y = 0;
      this.col2.y = 1;
      this.col3.y = 0;
      this.col1.z = 0;
      this.col2.z = 0;
      this.col3.z = 1;
    };
    b.prototype.SetZero = function () {
      this.col1.x = 0;
      this.col2.x = 0;
      this.col3.x = 0;
      this.col1.y = 0;
      this.col2.y = 0;
      this.col3.y = 0;
      this.col1.z = 0;
      this.col2.z = 0;
      this.col3.z = 0;
    };
    b.prototype.Solve22 = function (a, b, g) {
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      var m = this.col1.x,
        h = this.col2.x,
        p = this.col1.y,
        n = this.col2.y,
        w = m * n - h * p;
      0 != w && (w = 1 / w);
      a.x = w * (n * b - h * g);
      a.y = w * (m * g - p * b);
      return a;
    };
    b.prototype.Solve33 = function (a, b, g, h) {
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      void 0 === h && (h = 0);
      var m = this.col1.x,
        p = this.col1.y,
        n = this.col1.z,
        w = this.col2.x,
        u = this.col2.y,
        d = this.col2.z,
        O = this.col3.x,
        H = this.col3.y,
        J = this.col3.z,
        C = m * (u * J - d * H) + p * (d * O - w * J) + n * (w * H - u * O);
      0 != C && (C = 1 / C);
      a.x = C * (b * (u * J - d * H) + g * (d * O - w * J) + h * (w * H - u * O));
      a.y = C * (m * (g * J - h * H) + p * (h * O - b * J) + n * (b * H - g * O));
      a.z = C * (m * (u * h - d * g) + p * (d * b - w * h) + n * (w * g - u * b));
      return a;
    };
    n.b2Math = function () {};
    n.IsValid = function (a) {
      void 0 === a && (a = 0);
      return isFinite(a);
    };
    n.Dot = function (a, b) {
      return a.x * b.x + a.y * b.y;
    };
    n.CrossVV = function (a, b) {
      return a.x * b.y - a.y * b.x;
    };
    n.CrossVF = function (a, b) {
      void 0 === b && (b = 0);
      return new g(b * a.y, -b * a.x);
    };
    n.CrossFV = function (a, b) {
      void 0 === a && (a = 0);
      return new g(-a * b.y, a * b.x);
    };
    n.MulMV = function (a, b) {
      return new g(a.col1.x * b.x + a.col2.x * b.y, a.col1.y * b.x + a.col2.y * b.y);
    };
    n.MulTMV = function (a, b) {
      return new g(n.Dot(b, a.col1), n.Dot(b, a.col2));
    };
    n.MulX = function (a, b) {
      b = n.MulMV(a.R, b);
      b.x += a.position.x;
      b.y += a.position.y;
      return b;
    };
    n.MulXT = function (a, b) {
      b = n.SubtractVV(b, a.position);
      var m = b.x * a.R.col1.x + b.y * a.R.col1.y;
      b.y = b.x * a.R.col2.x + b.y * a.R.col2.y;
      b.x = m;
      return b;
    };
    n.AddVV = function (a, b) {
      return new g(a.x + b.x, a.y + b.y);
    };
    n.SubtractVV = function (a, b) {
      return new g(a.x - b.x, a.y - b.y);
    };
    n.Distance = function (a, b) {
      var m = a.x - b.x;
      a = a.y - b.y;
      return Math.sqrt(m * m + a * a);
    };
    n.DistanceSquared = function (a, b) {
      var m = a.x - b.x;
      a = a.y - b.y;
      return m * m + a * a;
    };
    n.MulFV = function (a, b) {
      void 0 === a && (a = 0);
      return new g(a * b.x, a * b.y);
    };
    n.AddMM = function (b, g) {
      return a.FromVV(n.AddVV(b.col1, g.col1), n.AddVV(b.col2, g.col2));
    };
    n.MulMM = function (b, g) {
      return a.FromVV(n.MulMV(b, g.col1), n.MulMV(b, g.col2));
    };
    n.MulTMM = function (b, h) {
      var m = new g(n.Dot(b.col1, h.col1), n.Dot(b.col2, h.col1));
      b = new g(n.Dot(b.col1, h.col2), n.Dot(b.col2, h.col2));
      return a.FromVV(m, b);
    };
    n.Abs = function (a) {
      void 0 === a && (a = 0);
      return 0 < a ? a : -a;
    };
    n.AbsV = function (a) {
      return new g(n.Abs(a.x), n.Abs(a.y));
    };
    n.AbsM = function (b) {
      return a.FromVV(n.AbsV(b.col1), n.AbsV(b.col2));
    };
    n.Min = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return a < b ? a : b;
    };
    n.MinV = function (a, b) {
      return new g(n.Min(a.x, b.x), n.Min(a.y, b.y));
    };
    n.Max = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return a > b ? a : b;
    };
    n.MaxV = function (a, b) {
      return new g(n.Max(a.x, b.x), n.Max(a.y, b.y));
    };
    n.Clamp = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      return a < b ? b : a > g ? g : a;
    };
    n.ClampV = function (a, b, g) {
      return n.MaxV(b, n.MinV(a, g));
    };
    n.Swap = function (a, b) {
      var m = a[0];
      a[0] = b[0];
      b[0] = m;
    };
    n.Random = function () {
      return 2 * Math.random() - 1;
    };
    n.RandomRange = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return (b - a) * Math.random() + a;
    };
    n.NextPowerOfTwo = function (a) {
      void 0 === a && (a = 0);
      a |= a >> 1 & 2147483647;
      a |= a >> 2 & 1073741823;
      a |= a >> 4 & 268435455;
      a |= a >> 8 & 16777215;
      return (a | a >> 16 & 65535) + 1;
    };
    n.IsPowerOfTwo = function (a) {
      void 0 === a && (a = 0);
      return 0 < a && 0 == (a & a - 1);
    };
    l.postDefs.push(function () {
      l.Common.Math.b2Math.b2Vec2_zero = new g(0, 0);
      l.Common.Math.b2Math.b2Mat22_identity = a.FromVV(new g(1, 0), new g(0, 1));
      l.Common.Math.b2Math.b2Transform_identity = new h(n.b2Vec2_zero, n.b2Mat22_identity);
    });
    p.b2Sweep = function () {
      this.localCenter = new g();
      this.c0 = new g();
      this.c = new g();
    };
    p.prototype.Set = function (a) {
      this.localCenter.SetV(a.localCenter);
      this.c0.SetV(a.c0);
      this.c.SetV(a.c);
      this.a0 = a.a0;
      this.a = a.a;
      this.t0 = a.t0;
    };
    p.prototype.Copy = function () {
      var a = new p();
      a.localCenter.SetV(this.localCenter);
      a.c0.SetV(this.c0);
      a.c.SetV(this.c);
      a.a0 = this.a0;
      a.a = this.a;
      a.t0 = this.t0;
      return a;
    };
    p.prototype.GetTransform = function (a, b) {
      void 0 === b && (b = 0);
      a.position.x = (1 - b) * this.c0.x + b * this.c.x;
      a.position.y = (1 - b) * this.c0.y + b * this.c.y;
      a.R.Set((1 - b) * this.a0 + b * this.a);
      b = a.R;
      a.position.x -= b.col1.x * this.localCenter.x + b.col2.x * this.localCenter.y;
      a.position.y -= b.col1.y * this.localCenter.x + b.col2.y * this.localCenter.y;
    };
    p.prototype.Advance = function (a) {
      void 0 === a && (a = 0);
      if (this.t0 < a && 1 - this.t0 > Number.MIN_VALUE) {
        var b = (a - this.t0) / (1 - this.t0);
        this.c0.x = (1 - b) * this.c0.x + b * this.c.x;
        this.c0.y = (1 - b) * this.c0.y + b * this.c.y;
        this.a0 = (1 - b) * this.a0 + b * this.a;
        this.t0 = a;
      }
    };
    h.b2Transform = function () {
      this.position = new g();
      this.R = new a();
    };
    h.prototype.b2Transform = function (a, b) {
      void 0 === a && (a = null);
      void 0 === b && (b = null);
      a && (this.position.SetV(a), this.R.SetM(b));
    };
    h.prototype.Initialize = function (a, b) {
      this.position.SetV(a);
      this.R.SetM(b);
    };
    h.prototype.SetIdentity = function () {
      this.position.SetZero();
      this.R.SetIdentity();
    };
    h.prototype.Set = function (a) {
      this.position.SetV(a.position);
      this.R.SetM(a.R);
    };
    h.prototype.GetAngle = function () {
      return Math.atan2(this.R.col1.y, this.R.col1.x);
    };
    g.b2Vec2 = function () {};
    g.prototype.b2Vec2 = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.x = a;
      this.y = b;
    };
    g.prototype.SetZero = function () {
      this.y = this.x = 0;
    };
    g.prototype.Set = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.x = a;
      this.y = b;
    };
    g.prototype.SetV = function (a) {
      this.x = a.x;
      this.y = a.y;
    };
    g.prototype.GetNegative = function () {
      return new g(-this.x, -this.y);
    };
    g.prototype.NegativeSelf = function () {
      this.x = -this.x;
      this.y = -this.y;
    };
    g.Make = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      return new g(a, b);
    };
    g.prototype.Copy = function () {
      return new g(this.x, this.y);
    };
    g.prototype.Add = function (a) {
      this.x += a.x;
      this.y += a.y;
    };
    g.prototype.Subtract = function (a) {
      this.x -= a.x;
      this.y -= a.y;
    };
    g.prototype.Multiply = function (a) {
      void 0 === a && (a = 0);
      this.x *= a;
      this.y *= a;
    };
    g.prototype.MulM = function (a) {
      var b = this.x;
      this.x = a.col1.x * b + a.col2.x * this.y;
      this.y = a.col1.y * b + a.col2.y * this.y;
    };
    g.prototype.MulTM = function (a) {
      var b = n.Dot(this, a.col1);
      this.y = n.Dot(this, a.col2);
      this.x = b;
    };
    g.prototype.CrossVF = function (a) {
      void 0 === a && (a = 0);
      var b = this.x;
      this.x = a * this.y;
      this.y = -a * b;
    };
    g.prototype.CrossFV = function (a) {
      void 0 === a && (a = 0);
      var b = this.x;
      this.x = -a * this.y;
      this.y = a * b;
    };
    g.prototype.MinV = function (a) {
      this.x = this.x < a.x ? this.x : a.x;
      this.y = this.y < a.y ? this.y : a.y;
    };
    g.prototype.MaxV = function (a) {
      this.x = this.x > a.x ? this.x : a.x;
      this.y = this.y > a.y ? this.y : a.y;
    };
    g.prototype.Abs = function () {
      0 > this.x && (this.x = -this.x);
      0 > this.y && (this.y = -this.y);
    };
    g.prototype.Length = function () {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    };
    g.prototype.LengthSquared = function () {
      return this.x * this.x + this.y * this.y;
    };
    g.prototype.Normalize = function () {
      var a = Math.sqrt(this.x * this.x + this.y * this.y);
      if (a < Number.MIN_VALUE) return 0;
      var b = 1 / a;
      this.x *= b;
      this.y *= b;
      return a;
    };
    g.prototype.IsValid = function () {
      return n.IsValid(this.x) && n.IsValid(this.y);
    };
    u.b2Vec3 = function () {};
    u.prototype.b2Vec3 = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      this.x = a;
      this.y = b;
      this.z = g;
    };
    u.prototype.SetZero = function () {
      this.x = this.y = this.z = 0;
    };
    u.prototype.Set = function (a, b, g) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      void 0 === g && (g = 0);
      this.x = a;
      this.y = b;
      this.z = g;
    };
    u.prototype.SetV = function (a) {
      this.x = a.x;
      this.y = a.y;
      this.z = a.z;
    };
    u.prototype.GetNegative = function () {
      return new u(-this.x, -this.y, -this.z);
    };
    u.prototype.NegativeSelf = function () {
      this.x = -this.x;
      this.y = -this.y;
      this.z = -this.z;
    };
    u.prototype.Copy = function () {
      return new u(this.x, this.y, this.z);
    };
    u.prototype.Add = function (a) {
      this.x += a.x;
      this.y += a.y;
      this.z += a.z;
    };
    u.prototype.Subtract = function (a) {
      this.x -= a.x;
      this.y -= a.y;
      this.z -= a.z;
    };
    u.prototype.Multiply = function (a) {
      void 0 === a && (a = 0);
      this.x *= a;
      this.y *= a;
      this.z *= a;
    };
  })();
  (function () {
    var a = l.Common.Math.b2Math,
      b = l.Common.Math.b2Sweep,
      n = l.Common.Math.b2Transform,
      p = l.Common.Math.b2Vec2,
      h = l.Common.b2Color,
      g = l.Common.b2Settings,
      u = l.Collision.b2AABB,
      m = l.Collision.b2ContactPoint,
      w = l.Collision.b2DynamicTreeBroadPhase,
      O = l.Collision.b2RayCastInput,
      K = l.Collision.b2RayCastOutput,
      G = l.Collision.Shapes.b2CircleShape,
      A = l.Collision.Shapes.b2EdgeShape,
      x = l.Collision.Shapes.b2MassData,
      S = l.Collision.Shapes.b2PolygonShape,
      T = l.Collision.Shapes.b2Shape,
      d = l.Dynamics.b2Body,
      P = l.Dynamics.b2BodyDef,
      H = l.Dynamics.b2ContactFilter,
      J = l.Dynamics.b2ContactImpulse,
      C = l.Dynamics.b2ContactListener,
      Q = l.Dynamics.b2ContactManager,
      B = l.Dynamics.b2DebugDraw,
      V = l.Dynamics.b2DestructionListener,
      I = l.Dynamics.b2FilterData,
      L = l.Dynamics.b2Fixture,
      W = l.Dynamics.b2FixtureDef,
      R = l.Dynamics.b2Island,
      e = l.Dynamics.b2TimeStep,
      r = l.Dynamics.b2World,
      F = l.Dynamics.Contacts.b2Contact,
      f = l.Dynamics.Contacts.b2ContactFactory,
      y = l.Dynamics.Contacts.b2ContactSolver,
      z = l.Dynamics.Joints.b2Joint,
      N = l.Dynamics.Joints.b2PulleyJoint;
    d.b2Body = function () {
      this.m_xf = new n();
      this.m_sweep = new b();
      this.m_linearVelocity = new p();
      this.m_force = new p();
    };
    d.prototype.connectEdges = function (c, k, e) {
      void 0 === e && (e = 0);
      var b = Math.atan2(k.GetDirectionVector().y, k.GetDirectionVector().x);
      e = a.MulFV(Math.tan(.5 * (b - e)), k.GetDirectionVector());
      e = a.SubtractVV(e, k.GetNormalVector());
      e = a.MulFV(g.b2_toiSlop, e);
      e = a.AddVV(e, k.GetVertex1());
      var f = a.AddVV(c.GetDirectionVector(), k.GetDirectionVector());
      f.Normalize();
      var v = 0 < a.Dot(c.GetDirectionVector(), k.GetNormalVector());
      c.SetNextEdge(k, e, f, v);
      k.SetPrevEdge(c, e, f, v);
      return b;
    };
    d.prototype.CreateFixture = function (c) {
      if (1 == this.m_world.IsLocked()) return null;
      var a = new L();
      a.Create(this, this.m_xf, c);
      this.m_flags & d.e_activeFlag && a.CreateProxy(this.m_world.m_contactManager.m_broadPhase, this.m_xf);
      a.m_next = this.m_fixtureList;
      this.m_fixtureList = a;
      ++this.m_fixtureCount;
      a.m_body = this;
      0 < a.m_density && this.ResetMassData();
      this.m_world.m_flags |= r.e_newFixture;
      return a;
    };
    d.prototype.CreateFixture2 = function (c, a) {
      void 0 === a && (a = 0);
      var k = new W();
      k.shape = c;
      k.density = a;
      return this.CreateFixture(k);
    };
    d.prototype.DestroyFixture = function (c) {
      if (1 != this.m_world.IsLocked()) {
        for (var a = this.m_fixtureList, e = null; null != a;) {
          if (a == c) {
            e ? e.m_next = c.m_next : this.m_fixtureList = c.m_next;
            break;
          }
          e = a;
          a = a.m_next;
        }
        for (a = this.m_contactList; a;) {
          e = a.contact;
          a = a.next;
          var b = e.GetFixtureA(),
            f = e.GetFixtureB();
          c != b && c != f || this.m_world.m_contactManager.Destroy(e);
        }
        this.m_flags & d.e_activeFlag && c.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
        c.Destroy();
        c.m_body = null;
        c.m_next = null;
        --this.m_fixtureCount;
        this.ResetMassData();
      }
    };
    d.prototype.SetPositionAndAngle = function (c, a) {
      void 0 === a && (a = 0);
      if (1 != this.m_world.IsLocked()) {
        this.m_xf.R.Set(a);
        this.m_xf.position.SetV(c);
        c = this.m_xf.R;
        var e = this.m_sweep.localCenter;
        this.m_sweep.c.x = c.col1.x * e.x + c.col2.x * e.y;
        this.m_sweep.c.y = c.col1.y * e.x + c.col2.y * e.y;
        this.m_sweep.c.x += this.m_xf.position.x;
        this.m_sweep.c.y += this.m_xf.position.y;
        this.m_sweep.c0.SetV(this.m_sweep.c);
        this.m_sweep.a0 = this.m_sweep.a = a;
        c = this.m_world.m_contactManager.m_broadPhase;
        for (a = this.m_fixtureList; a; a = a.m_next) a.Synchronize(c, this.m_xf, this.m_xf);
        this.m_world.m_contactManager.FindNewContacts();
      }
    };
    d.prototype.SetTransform = function (c) {
      this.SetPositionAndAngle(c.position, c.GetAngle());
    };
    d.prototype.GetTransform = function () {
      return this.m_xf;
    };
    d.prototype.GetPosition = function () {
      return this.m_xf.position;
    };
    d.prototype.SetPosition = function (c) {
      this.SetPositionAndAngle(c, this.GetAngle());
    };
    d.prototype.GetAngle = function () {
      return this.m_sweep.a;
    };
    d.prototype.SetAngle = function (c) {
      void 0 === c && (c = 0);
      this.SetPositionAndAngle(this.GetPosition(), c);
    };
    d.prototype.GetWorldCenter = function () {
      return this.m_sweep.c;
    };
    d.prototype.GetLocalCenter = function () {
      return this.m_sweep.localCenter;
    };
    d.prototype.SetLinearVelocity = function (c) {
      this.m_type != d.b2_staticBody && this.m_linearVelocity.SetV(c);
    };
    d.prototype.GetLinearVelocity = function () {
      return this.m_linearVelocity;
    };
    d.prototype.SetAngularVelocity = function (c) {
      void 0 === c && (c = 0);
      this.m_type != d.b2_staticBody && (this.m_angularVelocity = c);
    };
    d.prototype.GetAngularVelocity = function () {
      return this.m_angularVelocity;
    };
    d.prototype.GetDefinition = function () {
      var c = new P();
      c.type = this.GetType();
      c.allowSleep = (this.m_flags & d.e_allowSleepFlag) == d.e_allowSleepFlag;
      c.angle = this.GetAngle();
      c.angularDamping = this.m_angularDamping;
      c.angularVelocity = this.m_angularVelocity;
      c.fixedRotation = (this.m_flags & d.e_fixedRotationFlag) == d.e_fixedRotationFlag;
      c.bullet = (this.m_flags & d.e_bulletFlag) == d.e_bulletFlag;
      c.awake = (this.m_flags & d.e_awakeFlag) == d.e_awakeFlag;
      c.linearDamping = this.m_linearDamping;
      c.linearVelocity.SetV(this.GetLinearVelocity());
      c.position = this.GetPosition();
      c.userData = this.GetUserData();
      return c;
    };
    d.prototype.ApplyForce = function (c, a) {
      this.m_type == d.b2_dynamicBody && (0 == this.IsAwake() && this.SetAwake(!0), this.m_force.x += c.x, this.m_force.y += c.y, this.m_torque += (a.x - this.m_sweep.c.x) * c.y - (a.y - this.m_sweep.c.y) * c.x);
    };
    d.prototype.ApplyTorque = function (c) {
      void 0 === c && (c = 0);
      this.m_type == d.b2_dynamicBody && (0 == this.IsAwake() && this.SetAwake(!0), this.m_torque += c);
    };
    d.prototype.ApplyImpulse = function (c, a) {
      this.m_type == d.b2_dynamicBody && (0 == this.IsAwake() && this.SetAwake(!0), this.m_linearVelocity.x += this.m_invMass * c.x, this.m_linearVelocity.y += this.m_invMass * c.y, this.m_angularVelocity += this.m_invI * ((a.x - this.m_sweep.c.x) * c.y - (a.y - this.m_sweep.c.y) * c.x));
    };
    d.prototype.Split = function (c) {
      for (var e = this.GetLinearVelocity().Copy(), b = this.GetAngularVelocity(), f = this.GetWorldCenter(), r = this.m_world.CreateBody(this.GetDefinition()), y, d = this.m_fixtureList; d;) if (c(d)) {
        var z = d.m_next;
        y ? y.m_next = z : this.m_fixtureList = z;
        this.m_fixtureCount--;
        d.m_next = r.m_fixtureList;
        r.m_fixtureList = d;
        r.m_fixtureCount++;
        d.m_body = r;
        d = z;
      } else y = d, d = d.m_next;
      this.ResetMassData();
      r.ResetMassData();
      y = this.GetWorldCenter();
      c = r.GetWorldCenter();
      y = a.AddVV(e, a.CrossFV(b, a.SubtractVV(y, f)));
      e = a.AddVV(e, a.CrossFV(b, a.SubtractVV(c, f)));
      this.SetLinearVelocity(y);
      r.SetLinearVelocity(e);
      this.SetAngularVelocity(b);
      r.SetAngularVelocity(b);
      this.SynchronizeFixtures();
      r.SynchronizeFixtures();
      return r;
    };
    d.prototype.Merge = function (c) {
      var a;
      for (a = c.m_fixtureList; a;) {
        var e = a.m_next;
        c.m_fixtureCount--;
        a.m_next = this.m_fixtureList;
        this.m_fixtureList = a;
        this.m_fixtureCount++;
        a.m_body = void 0;
        a = e;
      }
      this.GetWorldCenter();
      c.GetWorldCenter();
      this.GetLinearVelocity().Copy();
      c.GetLinearVelocity().Copy();
      this.GetAngularVelocity();
      c.GetAngularVelocity();
      this.ResetMassData();
      this.SynchronizeFixtures();
    };
    d.prototype.GetMass = function () {
      return this.m_mass;
    };
    d.prototype.GetInertia = function () {
      return this.m_I;
    };
    d.prototype.GetMassData = function (c) {
      c.mass = this.m_mass;
      c.I = this.m_I;
      c.center.SetV(this.m_sweep.localCenter);
    };
    d.prototype.SetMassData = function (c) {
      g.b2Assert(0 == this.m_world.IsLocked());
      if (1 != this.m_world.IsLocked() && this.m_type == d.b2_dynamicBody) {
        this.m_invI = this.m_I = this.m_invMass = 0;
        this.m_mass = c.mass;
        0 >= this.m_mass && (this.m_mass = 1);
        this.m_invMass = 1 / this.m_mass;
        0 < c.I && 0 == (this.m_flags & d.e_fixedRotationFlag) && (this.m_I = c.I - this.m_mass * (c.center.x * c.center.x + c.center.y * c.center.y), this.m_invI = 1 / this.m_I);
        var e = this.m_sweep.c.Copy();
        this.m_sweep.localCenter.SetV(c.center);
        this.m_sweep.c0.SetV(a.MulX(this.m_xf, this.m_sweep.localCenter));
        this.m_sweep.c.SetV(this.m_sweep.c0);
        this.m_linearVelocity.x += this.m_angularVelocity * -(this.m_sweep.c.y - e.y);
        this.m_linearVelocity.y += this.m_angularVelocity * +(this.m_sweep.c.x - e.x);
      }
    };
    d.prototype.ResetMassData = function () {
      this.m_invI = this.m_I = this.m_invMass = this.m_mass = 0;
      this.m_sweep.localCenter.SetZero();
      if (this.m_type != d.b2_staticBody && this.m_type != d.b2_kinematicBody) {
        for (var c = p.Make(0, 0), e = this.m_fixtureList; e; e = e.m_next) if (0 != e.m_density) {
          var b = e.GetMassData();
          this.m_mass += b.mass;
          c.x += b.center.x * b.mass;
          c.y += b.center.y * b.mass;
          this.m_I += b.I;
        }
        0 < this.m_mass ? (this.m_invMass = 1 / this.m_mass, c.x *= this.m_invMass, c.y *= this.m_invMass) : this.m_invMass = this.m_mass = 1;
        0 < this.m_I && 0 == (this.m_flags & d.e_fixedRotationFlag) ? (this.m_I -= this.m_mass * (c.x * c.x + c.y * c.y), this.m_I *= this.m_inertiaScale, g.b2Assert(0 < this.m_I), this.m_invI = 1 / this.m_I) : this.m_invI = this.m_I = 0;
        e = this.m_sweep.c.Copy();
        this.m_sweep.localCenter.SetV(c);
        this.m_sweep.c0.SetV(a.MulX(this.m_xf, this.m_sweep.localCenter));
        this.m_sweep.c.SetV(this.m_sweep.c0);
        this.m_linearVelocity.x += this.m_angularVelocity * -(this.m_sweep.c.y - e.y);
        this.m_linearVelocity.y += this.m_angularVelocity * +(this.m_sweep.c.x - e.x);
      }
    };
    d.prototype.GetWorldPoint = function (c) {
      var a = this.m_xf.R;
      c = new p(a.col1.x * c.x + a.col2.x * c.y, a.col1.y * c.x + a.col2.y * c.y);
      c.x += this.m_xf.position.x;
      c.y += this.m_xf.position.y;
      return c;
    };
    d.prototype.GetWorldVector = function (c) {
      return a.MulMV(this.m_xf.R, c);
    };
    d.prototype.GetLocalPoint = function (c) {
      return a.MulXT(this.m_xf, c);
    };
    d.prototype.GetLocalVector = function (c) {
      return a.MulTMV(this.m_xf.R, c);
    };
    d.prototype.GetLinearVelocityFromWorldPoint = function (c) {
      return new p(this.m_linearVelocity.x - this.m_angularVelocity * (c.y - this.m_sweep.c.y), this.m_linearVelocity.y + this.m_angularVelocity * (c.x - this.m_sweep.c.x));
    };
    d.prototype.GetLinearVelocityFromLocalPoint = function (c) {
      var a = this.m_xf.R;
      c = new p(a.col1.x * c.x + a.col2.x * c.y, a.col1.y * c.x + a.col2.y * c.y);
      c.x += this.m_xf.position.x;
      c.y += this.m_xf.position.y;
      return new p(this.m_linearVelocity.x - this.m_angularVelocity * (c.y - this.m_sweep.c.y), this.m_linearVelocity.y + this.m_angularVelocity * (c.x - this.m_sweep.c.x));
    };
    d.prototype.GetLinearDamping = function () {
      return this.m_linearDamping;
    };
    d.prototype.SetLinearDamping = function (c) {
      void 0 === c && (c = 0);
      this.m_linearDamping = c;
    };
    d.prototype.GetAngularDamping = function () {
      return this.m_angularDamping;
    };
    d.prototype.SetAngularDamping = function (c) {
      void 0 === c && (c = 0);
      this.m_angularDamping = c;
    };
    d.prototype.SetType = function (c) {
      void 0 === c && (c = 0);
      if (this.m_type != c) for (this.m_type = c, this.ResetMassData(), this.m_type == d.b2_staticBody && (this.m_linearVelocity.SetZero(), this.m_angularVelocity = 0), this.SetAwake(!0), this.m_force.SetZero(), this.m_torque = 0, c = this.m_contactList; c; c = c.next) c.contact.FlagForFiltering();
    };
    d.prototype.GetType = function () {
      return this.m_type;
    };
    d.prototype.SetBullet = function (c) {
      this.m_flags = c ? this.m_flags | d.e_bulletFlag : this.m_flags & ~d.e_bulletFlag;
    };
    d.prototype.IsBullet = function () {
      return (this.m_flags & d.e_bulletFlag) == d.e_bulletFlag;
    };
    d.prototype.SetSleepingAllowed = function (c) {
      c ? this.m_flags |= d.e_allowSleepFlag : (this.m_flags &= ~d.e_allowSleepFlag, this.SetAwake(!0));
    };
    d.prototype.SetAwake = function (c) {
      c ? (this.m_flags |= d.e_awakeFlag, this.m_sleepTime = 0) : (this.m_flags &= ~d.e_awakeFlag, this.m_sleepTime = 0, this.m_linearVelocity.SetZero(), this.m_angularVelocity = 0, this.m_force.SetZero(), this.m_torque = 0);
    };
    d.prototype.IsAwake = function () {
      return (this.m_flags & d.e_awakeFlag) == d.e_awakeFlag;
    };
    d.prototype.SetFixedRotation = function (c) {
      this.m_flags = c ? this.m_flags | d.e_fixedRotationFlag : this.m_flags & ~d.e_fixedRotationFlag;
      this.ResetMassData();
    };
    d.prototype.IsFixedRotation = function () {
      return (this.m_flags & d.e_fixedRotationFlag) == d.e_fixedRotationFlag;
    };
    d.prototype.SetActive = function (c) {
      if (c != this.IsActive()) {
        var a;
        if (c) for (this.m_flags |= d.e_activeFlag, c = this.m_world.m_contactManager.m_broadPhase, a = this.m_fixtureList; a; a = a.m_next) a.CreateProxy(c, this.m_xf);else {
          this.m_flags &= ~d.e_activeFlag;
          c = this.m_world.m_contactManager.m_broadPhase;
          for (a = this.m_fixtureList; a; a = a.m_next) a.DestroyProxy(c);
          for (c = this.m_contactList; c;) a = c, c = c.next, this.m_world.m_contactManager.Destroy(a.contact);
          this.m_contactList = null;
        }
      }
    };
    d.prototype.IsActive = function () {
      return (this.m_flags & d.e_activeFlag) == d.e_activeFlag;
    };
    d.prototype.IsSleepingAllowed = function () {
      return (this.m_flags & d.e_allowSleepFlag) == d.e_allowSleepFlag;
    };
    d.prototype.GetFixtureList = function () {
      return this.m_fixtureList;
    };
    d.prototype.GetJointList = function () {
      return this.m_jointList;
    };
    d.prototype.GetControllerList = function () {
      return this.m_controllerList;
    };
    d.prototype.GetContactList = function () {
      return this.m_contactList;
    };
    d.prototype.GetNext = function () {
      return this.m_next;
    };
    d.prototype.GetUserData = function () {
      return this.m_userData;
    };
    d.prototype.SetUserData = function (c) {
      this.m_userData = c;
    };
    d.prototype.GetWorld = function () {
      return this.m_world;
    };
    d.prototype.b2Body = function (c, a) {
      this.m_flags = 0;
      c.bullet && (this.m_flags |= d.e_bulletFlag);
      c.fixedRotation && (this.m_flags |= d.e_fixedRotationFlag);
      c.allowSleep && (this.m_flags |= d.e_allowSleepFlag);
      c.awake && (this.m_flags |= d.e_awakeFlag);
      c.active && (this.m_flags |= d.e_activeFlag);
      this.m_world = a;
      this.m_xf.position.SetV(c.position);
      this.m_xf.R.Set(c.angle);
      this.m_sweep.localCenter.SetZero();
      this.m_sweep.t0 = 1;
      this.m_sweep.a0 = this.m_sweep.a = c.angle;
      a = this.m_xf.R;
      var e = this.m_sweep.localCenter;
      this.m_sweep.c.x = a.col1.x * e.x + a.col2.x * e.y;
      this.m_sweep.c.y = a.col1.y * e.x + a.col2.y * e.y;
      this.m_sweep.c.x += this.m_xf.position.x;
      this.m_sweep.c.y += this.m_xf.position.y;
      this.m_sweep.c0.SetV(this.m_sweep.c);
      this.m_contactList = this.m_controllerList = this.m_jointList = null;
      this.m_controllerCount = 0;
      this.m_next = this.m_prev = null;
      this.m_linearVelocity.SetV(c.linearVelocity);
      this.m_angularVelocity = c.angularVelocity;
      this.m_linearDamping = c.linearDamping;
      this.m_angularDamping = c.angularDamping;
      this.m_force.Set(0, 0);
      this.m_sleepTime = this.m_torque = 0;
      this.m_type = c.type;
      this.m_invMass = this.m_type == d.b2_dynamicBody ? this.m_mass = 1 : this.m_mass = 0;
      this.m_invI = this.m_I = 0;
      this.m_inertiaScale = c.inertiaScale;
      this.m_userData = c.userData;
      this.m_fixtureList = null;
      this.m_fixtureCount = 0;
    };
    d.prototype.SynchronizeFixtures = function () {
      var c = d.s_xf1;
      c.R.Set(this.m_sweep.a0);
      var a = c.R,
        e = this.m_sweep.localCenter;
      c.position.x = this.m_sweep.c0.x - (a.col1.x * e.x + a.col2.x * e.y);
      c.position.y = this.m_sweep.c0.y - (a.col1.y * e.x + a.col2.y * e.y);
      e = this.m_world.m_contactManager.m_broadPhase;
      for (a = this.m_fixtureList; a; a = a.m_next) a.Synchronize(e, c, this.m_xf);
    };
    d.prototype.SynchronizeTransform = function () {
      this.m_xf.R.Set(this.m_sweep.a);
      var c = this.m_xf.R,
        a = this.m_sweep.localCenter;
      this.m_xf.position.x = this.m_sweep.c.x - (c.col1.x * a.x + c.col2.x * a.y);
      this.m_xf.position.y = this.m_sweep.c.y - (c.col1.y * a.x + c.col2.y * a.y);
    };
    d.prototype.ShouldCollide = function (c) {
      if (this.m_type != d.b2_dynamicBody && c.m_type != d.b2_dynamicBody) return !1;
      for (var a = this.m_jointList; a; a = a.next) if (a.other == c && 0 == a.joint.m_collideConnected) return !1;
      return !0;
    };
    d.prototype.Advance = function (c) {
      void 0 === c && (c = 0);
      this.m_sweep.Advance(c);
      this.m_sweep.c.SetV(this.m_sweep.c0);
      this.m_sweep.a = this.m_sweep.a0;
      this.SynchronizeTransform();
    };
    l.postDefs.push(function () {
      l.Dynamics.b2Body.s_xf1 = new n();
      l.Dynamics.b2Body.e_islandFlag = 1;
      l.Dynamics.b2Body.e_awakeFlag = 2;
      l.Dynamics.b2Body.e_allowSleepFlag = 4;
      l.Dynamics.b2Body.e_bulletFlag = 8;
      l.Dynamics.b2Body.e_fixedRotationFlag = 16;
      l.Dynamics.b2Body.e_activeFlag = 32;
      l.Dynamics.b2Body.b2_staticBody = 0;
      l.Dynamics.b2Body.b2_kinematicBody = 1;
      l.Dynamics.b2Body.b2_dynamicBody = 2;
    });
    P.b2BodyDef = function () {
      this.position = new p();
      this.linearVelocity = new p();
    };
    P.prototype.b2BodyDef = function () {
      this.userData = null;
      this.position.Set(0, 0);
      this.angle = 0;
      this.linearVelocity.Set(0, 0);
      this.angularDamping = this.linearDamping = this.angularVelocity = 0;
      this.awake = this.allowSleep = !0;
      this.bullet = this.fixedRotation = !1;
      this.type = d.b2_staticBody;
      this.active = !0;
      this.inertiaScale = 1;
    };
    H.b2ContactFilter = function () {};
    H.prototype.ShouldCollide = function (c, a) {
      c = c.GetFilterData();
      a = a.GetFilterData();
      return c.groupIndex == a.groupIndex && 0 != c.groupIndex ? 0 < c.groupIndex : 0 != (c.maskBits & a.categoryBits) && 0 != (c.categoryBits & a.maskBits);
    };
    H.prototype.RayCollide = function (c, a) {
      return c ? this.ShouldCollide(c instanceof L ? c : null, a) : !0;
    };
    l.postDefs.push(function () {
      l.Dynamics.b2ContactFilter.b2_defaultFilter = new H();
    });
    J.b2ContactImpulse = function () {
      this.normalImpulses = new M(g.b2_maxManifoldPoints);
      this.tangentImpulses = new M(g.b2_maxManifoldPoints);
    };
    C.b2ContactListener = function () {};
    C.prototype.BeginContact = function () {};
    C.prototype.EndContact = function () {};
    C.prototype.PreSolve = function () {};
    C.prototype.PostSolve = function () {};
    l.postDefs.push(function () {
      l.Dynamics.b2ContactListener.b2_defaultListener = new C();
    });
    Q.b2ContactManager = function () {};
    Q.prototype.b2ContactManager = function () {
      this.m_world = null;
      this.m_contactCount = 0;
      this.m_contactFilter = H.b2_defaultFilter;
      this.m_contactListener = C.b2_defaultListener;
      this.m_contactFactory = new f(this.m_allocator);
      this.m_broadPhase = new w();
    };
    Q.prototype.AddPair = function (c, a) {
      c = c instanceof L ? c : null;
      a = a instanceof L ? a : null;
      var e = c.GetBody(),
        k = a.GetBody();
      if (e != k) {
        for (var b = k.GetContactList(); b;) {
          if (b.other == e) {
            var f = b.contact.GetFixtureA(),
              r = b.contact.GetFixtureB();
            if (f == c && r == a || f == a && r == c) return;
          }
          b = b.next;
        }
        0 != k.ShouldCollide(e) && 0 != this.m_contactFilter.ShouldCollide(c, a) && (b = this.m_contactFactory.Create(c, a), c = b.GetFixtureA(), a = b.GetFixtureB(), e = c.m_body, k = a.m_body, b.m_prev = null, b.m_next = this.m_world.m_contactList, null != this.m_world.m_contactList && (this.m_world.m_contactList.m_prev = b), this.m_world.m_contactList = b, b.m_nodeA.contact = b, b.m_nodeA.other = k, b.m_nodeA.prev = null, b.m_nodeA.next = e.m_contactList, null != e.m_contactList && (e.m_contactList.prev = b.m_nodeA), e.m_contactList = b.m_nodeA, b.m_nodeB.contact = b, b.m_nodeB.other = e, b.m_nodeB.prev = null, b.m_nodeB.next = k.m_contactList, null != k.m_contactList && (k.m_contactList.prev = b.m_nodeB), k.m_contactList = b.m_nodeB, ++this.m_world.m_contactCount);
      }
    };
    Q.prototype.FindNewContacts = function () {
      this.m_broadPhase.UpdatePairs(l.generateCallback(this, this.AddPair));
    };
    Q.prototype.Destroy = function (c) {
      var a = c.GetFixtureA(),
        e = c.GetFixtureB();
      a = a.GetBody();
      e = e.GetBody();
      c.IsTouching() && this.m_contactListener.EndContact(c);
      c.m_prev && (c.m_prev.m_next = c.m_next);
      c.m_next && (c.m_next.m_prev = c.m_prev);
      c == this.m_world.m_contactList && (this.m_world.m_contactList = c.m_next);
      c.m_nodeA.prev && (c.m_nodeA.prev.next = c.m_nodeA.next);
      c.m_nodeA.next && (c.m_nodeA.next.prev = c.m_nodeA.prev);
      c.m_nodeA == a.m_contactList && (a.m_contactList = c.m_nodeA.next);
      c.m_nodeB.prev && (c.m_nodeB.prev.next = c.m_nodeB.next);
      c.m_nodeB.next && (c.m_nodeB.next.prev = c.m_nodeB.prev);
      c.m_nodeB == e.m_contactList && (e.m_contactList = c.m_nodeB.next);
      this.m_contactFactory.Destroy(c);
      --this.m_contactCount;
    };
    Q.prototype.Collide = function () {
      for (var c = this.m_world.m_contactList; c;) {
        var a = c.GetFixtureA(),
          e = c.GetFixtureB(),
          b = a.GetBody(),
          f = e.GetBody();
        if (0 == b.IsAwake() && 0 == f.IsAwake()) c = c.GetNext();else {
          if (c.m_flags & F.e_filterFlag) {
            if (0 == f.ShouldCollide(b)) {
              a = c;
              c = a.GetNext();
              this.Destroy(a);
              continue;
            }
            if (0 == this.m_contactFilter.ShouldCollide(a, e)) {
              a = c;
              c = a.GetNext();
              this.Destroy(a);
              continue;
            }
            c.m_flags &= ~F.e_filterFlag;
          }
          0 == this.m_broadPhase.TestOverlap(a.m_proxy, e.m_proxy) ? (a = c, c = a.GetNext(), this.Destroy(a)) : (c.Update(this.m_contactListener), c = c.GetNext());
        }
      }
    };
    l.postDefs.push(function () {
      l.Dynamics.b2ContactManager.s_evalCP = new m();
    });
    B.b2DebugDraw = function () {};
    B.prototype.b2DebugDraw = function () {};
    B.prototype.SetFlags = function () {};
    B.prototype.GetFlags = function () {};
    B.prototype.AppendFlags = function () {};
    B.prototype.ClearFlags = function () {};
    B.prototype.SetSprite = function () {};
    B.prototype.GetSprite = function () {};
    B.prototype.SetDrawScale = function () {};
    B.prototype.GetDrawScale = function () {};
    B.prototype.SetLineThickness = function () {};
    B.prototype.GetLineThickness = function () {};
    B.prototype.SetAlpha = function () {};
    B.prototype.GetAlpha = function () {};
    B.prototype.SetFillAlpha = function () {};
    B.prototype.GetFillAlpha = function () {};
    B.prototype.SetXFormScale = function () {};
    B.prototype.GetXFormScale = function () {};
    B.prototype.DrawPolygon = function () {};
    B.prototype.DrawSolidPolygon = function () {};
    B.prototype.DrawCircle = function () {};
    B.prototype.DrawSolidCircle = function () {};
    B.prototype.DrawSegment = function () {};
    B.prototype.DrawTransform = function () {};
    l.postDefs.push(function () {
      l.Dynamics.b2DebugDraw.e_shapeBit = 1;
      l.Dynamics.b2DebugDraw.e_jointBit = 2;
      l.Dynamics.b2DebugDraw.e_aabbBit = 4;
      l.Dynamics.b2DebugDraw.e_pairBit = 8;
      l.Dynamics.b2DebugDraw.e_centerOfMassBit = 16;
      l.Dynamics.b2DebugDraw.e_controllerBit = 32;
    });
    V.b2DestructionListener = function () {};
    V.prototype.SayGoodbyeJoint = function () {};
    V.prototype.SayGoodbyeFixture = function () {};
    I.b2FilterData = function () {
      this.categoryBits = 1;
      this.maskBits = 65535;
      this.groupIndex = 0;
    };
    I.prototype.Copy = function () {
      var c = new I();
      c.categoryBits = this.categoryBits;
      c.maskBits = this.maskBits;
      c.groupIndex = this.groupIndex;
      return c;
    };
    L.b2Fixture = function () {
      this.m_filter = new I();
    };
    L.prototype.GetType = function () {
      return this.m_shape.GetType();
    };
    L.prototype.GetShape = function () {
      return this.m_shape;
    };
    L.prototype.SetSensor = function (c) {
      if (this.m_isSensor != c && (this.m_isSensor = c, null != this.m_body)) for (c = this.m_body.GetContactList(); c;) {
        var a = c.contact,
          e = a.GetFixtureA(),
          b = a.GetFixtureB();
        e != this && b != this || a.SetSensor(e.IsSensor() || b.IsSensor());
        c = c.next;
      }
    };
    L.prototype.IsSensor = function () {
      return this.m_isSensor;
    };
    L.prototype.SetFilterData = function (c) {
      this.m_filter = c.Copy();
      if (!this.m_body) for (c = this.m_body.GetContactList(); c;) {
        var a = c.contact,
          e = a.GetFixtureA(),
          b = a.GetFixtureB();
        e != this && b != this || a.FlagForFiltering();
        c = c.next;
      }
    };
    L.prototype.GetFilterData = function () {
      return this.m_filter.Copy();
    };
    L.prototype.GetBody = function () {
      return this.m_body;
    };
    L.prototype.GetNext = function () {
      return this.m_next;
    };
    L.prototype.GetUserData = function () {
      return this.m_userData;
    };
    L.prototype.SetUserData = function (c) {
      this.m_userData = c;
    };
    L.prototype.TestPoint = function (c) {
      return this.m_shape.TestPoint(this.m_body.GetTransform(), c);
    };
    L.prototype.RayCast = function (c, a) {
      return this.m_shape.RayCast(c, a, this.m_body.GetTransform());
    };
    L.prototype.GetMassData = function (c) {
      void 0 === c && (c = null);
      null == c && (c = new x());
      this.m_shape.ComputeMass(c, this.m_density);
      return c;
    };
    L.prototype.SetDensity = function (c) {
      void 0 === c && (c = 0);
      this.m_density = c;
    };
    L.prototype.GetDensity = function () {
      return this.m_density;
    };
    L.prototype.GetFriction = function () {
      return this.m_friction;
    };
    L.prototype.SetFriction = function (c) {
      void 0 === c && (c = 0);
      this.m_friction = c;
    };
    L.prototype.GetRestitution = function () {
      return this.m_restitution;
    };
    L.prototype.SetRestitution = function (c) {
      void 0 === c && (c = 0);
      this.m_restitution = c;
    };
    L.prototype.GetAABB = function () {
      return this.m_aabb;
    };
    L.prototype.b2Fixture = function () {
      this.m_aabb = new u();
      this.m_shape = this.m_next = this.m_body = this.m_userData = null;
      this.m_restitution = this.m_friction = this.m_density = 0;
    };
    L.prototype.Create = function (c, a, e) {
      this.m_userData = e.userData;
      this.m_friction = e.friction;
      this.m_restitution = e.restitution;
      this.m_body = c;
      this.m_next = null;
      this.m_filter = e.filter.Copy();
      this.m_isSensor = e.isSensor;
      this.m_shape = e.shape.Copy();
      this.m_density = e.density;
    };
    L.prototype.Destroy = function () {
      this.m_shape = null;
    };
    L.prototype.CreateProxy = function (c, a) {
      this.m_shape.ComputeAABB(this.m_aabb, a);
      this.m_proxy = c.CreateProxy(this.m_aabb, this);
    };
    L.prototype.DestroyProxy = function (c) {
      null != this.m_proxy && (c.DestroyProxy(this.m_proxy), this.m_proxy = null);
    };
    L.prototype.Synchronize = function (c, e, b) {
      if (this.m_proxy) {
        var k = new u(),
          f = new u();
        this.m_shape.ComputeAABB(k, e);
        this.m_shape.ComputeAABB(f, b);
        this.m_aabb.Combine(k, f);
        e = a.SubtractVV(b.position, e.position);
        c.MoveProxy(this.m_proxy, this.m_aabb, e);
      }
    };
    W.b2FixtureDef = function () {
      this.filter = new I();
    };
    W.prototype.b2FixtureDef = function () {
      this.userData = this.shape = null;
      this.friction = .2;
      this.density = this.restitution = 0;
      this.filter.categoryBits = 1;
      this.filter.maskBits = 65535;
      this.filter.groupIndex = 0;
      this.isSensor = !1;
    };
    R.b2Island = function () {};
    R.prototype.b2Island = function () {
      this.m_bodies = new D();
      this.m_contacts = new D();
      this.m_joints = new D();
    };
    R.prototype.Initialize = function (c, a, e, b, f, r) {
      void 0 === c && (c = 0);
      void 0 === a && (a = 0);
      void 0 === e && (e = 0);
      this.m_bodyCapacity = c;
      this.m_contactCapacity = a;
      this.m_jointCapacity = e;
      this.m_jointCount = this.m_contactCount = this.m_bodyCount = 0;
      this.m_allocator = b;
      this.m_listener = f;
      this.m_contactSolver = r;
      for (b = this.m_bodies.length; b < c; b++) this.m_bodies[b] = null;
      for (b = this.m_contacts.length; b < a; b++) this.m_contacts[b] = null;
      for (b = this.m_joints.length; b < e; b++) this.m_joints[b] = null;
    };
    R.prototype.Clear = function () {
      this.m_jointCount = this.m_contactCount = this.m_bodyCount = 0;
    };
    R.prototype.Solve = function (c, e, b) {
      var k;
      for (k = 0; k < this.m_bodyCount; ++k) {
        var f = this.m_bodies[k];
        f.GetType() == d.b2_dynamicBody && (f.m_linearVelocity.x += c.dt * (e.x + f.m_invMass * f.m_force.x), f.m_linearVelocity.y += c.dt * (e.y + f.m_invMass * f.m_force.y), f.m_angularVelocity += c.dt * f.m_invI * f.m_torque, f.m_linearVelocity.Multiply(a.Clamp(1 - c.dt * f.m_linearDamping, 0, 1)), f.m_angularVelocity *= a.Clamp(1 - c.dt * f.m_angularDamping, 0, 1));
      }
      this.m_contactSolver.Initialize(c, this.m_contacts, this.m_contactCount, this.m_allocator);
      e = this.m_contactSolver;
      e.InitVelocityConstraints(c);
      for (k = 0; k < this.m_jointCount; ++k) {
        var r = this.m_joints[k];
        r.InitVelocityConstraints(c);
      }
      for (k = 0; k < c.velocityIterations; ++k) {
        for (f = 0; f < this.m_jointCount; ++f) r = this.m_joints[f], r.SolveVelocityConstraints(c);
        e.SolveVelocityConstraints();
      }
      for (k = 0; k < this.m_jointCount; ++k) r = this.m_joints[k], r.FinalizeVelocityConstraints();
      e.FinalizeVelocityConstraints();
      for (k = 0; k < this.m_bodyCount; ++k) if (f = this.m_bodies[k], f.GetType() != d.b2_staticBody) {
        var v = c.dt * f.m_linearVelocity.x,
          y = c.dt * f.m_linearVelocity.y;
        v * v + y * y > g.b2_maxTranslationSquared && (f.m_linearVelocity.Normalize(), f.m_linearVelocity.x = f.m_linearVelocity.x * g.b2_maxTranslation * c.inv_dt, f.m_linearVelocity.y = f.m_linearVelocity.y * g.b2_maxTranslation * c.inv_dt);
        v = c.dt * f.m_angularVelocity;
        v * v > g.b2_maxRotationSquared && (f.m_angularVelocity = 0 > f.m_angularVelocity ? -g.b2_maxRotation * c.inv_dt : g.b2_maxRotation * c.inv_dt);
        f.m_sweep.c0.SetV(f.m_sweep.c);
        f.m_sweep.a0 = f.m_sweep.a;
        f.m_sweep.c.x += c.dt * f.m_linearVelocity.x;
        f.m_sweep.c.y += c.dt * f.m_linearVelocity.y;
        f.m_sweep.a += c.dt * f.m_angularVelocity;
        f.SynchronizeTransform();
      }
      for (k = 0; k < c.positionIterations; ++k) {
        v = e.SolvePositionConstraints(g.b2_contactBaumgarte);
        y = !0;
        for (f = 0; f < this.m_jointCount; ++f) r = this.m_joints[f], r = r.SolvePositionConstraints(g.b2_contactBaumgarte), y = y && r;
        if (v && y) break;
      }
      this.Report(e.m_constraints);
      if (b) {
        b = Number.MAX_VALUE;
        e = g.b2_linearSleepTolerance * g.b2_linearSleepTolerance;
        v = g.b2_angularSleepTolerance * g.b2_angularSleepTolerance;
        for (k = 0; k < this.m_bodyCount; ++k) f = this.m_bodies[k], f.GetType() != d.b2_staticBody && (0 == (f.m_flags & d.e_allowSleepFlag) && (b = f.m_sleepTime = 0), 0 == (f.m_flags & d.e_allowSleepFlag) || f.m_angularVelocity * f.m_angularVelocity > v || a.Dot(f.m_linearVelocity, f.m_linearVelocity) > e ? b = f.m_sleepTime = 0 : (f.m_sleepTime += c.dt, b = a.Min(b, f.m_sleepTime)));
        if (b >= g.b2_timeToSleep) for (k = 0; k < this.m_bodyCount; ++k) f = this.m_bodies[k], f.SetAwake(!1);
      }
    };
    R.prototype.SolveTOI = function (c) {
      var a, e;
      this.m_contactSolver.Initialize(c, this.m_contacts, this.m_contactCount, this.m_allocator);
      var b = this.m_contactSolver;
      for (a = 0; a < this.m_jointCount; ++a) this.m_joints[a].InitVelocityConstraints(c);
      for (a = 0; a < c.velocityIterations; ++a) for (b.SolveVelocityConstraints(), e = 0; e < this.m_jointCount; ++e) this.m_joints[e].SolveVelocityConstraints(c);
      for (a = 0; a < this.m_bodyCount; ++a) if (e = this.m_bodies[a], e.GetType() != d.b2_staticBody) {
        var f = c.dt * e.m_linearVelocity.x,
          r = c.dt * e.m_linearVelocity.y;
        f * f + r * r > g.b2_maxTranslationSquared && (e.m_linearVelocity.Normalize(), e.m_linearVelocity.x = e.m_linearVelocity.x * g.b2_maxTranslation * c.inv_dt, e.m_linearVelocity.y = e.m_linearVelocity.y * g.b2_maxTranslation * c.inv_dt);
        f = c.dt * e.m_angularVelocity;
        f * f > g.b2_maxRotationSquared && (e.m_angularVelocity = 0 > e.m_angularVelocity ? -g.b2_maxRotation * c.inv_dt : g.b2_maxRotation * c.inv_dt);
        e.m_sweep.c0.SetV(e.m_sweep.c);
        e.m_sweep.a0 = e.m_sweep.a;
        e.m_sweep.c.x += c.dt * e.m_linearVelocity.x;
        e.m_sweep.c.y += c.dt * e.m_linearVelocity.y;
        e.m_sweep.a += c.dt * e.m_angularVelocity;
        e.SynchronizeTransform();
      }
      for (a = 0; a < c.positionIterations; ++a) {
        f = b.SolvePositionConstraints(.75);
        r = !0;
        for (e = 0; e < this.m_jointCount; ++e) {
          var y = this.m_joints[e].SolvePositionConstraints(g.b2_contactBaumgarte);
          r = r && y;
        }
        if (f && r) break;
      }
      this.Report(b.m_constraints);
    };
    R.prototype.Report = function (c) {
      if (null != this.m_listener) for (var a = 0; a < this.m_contactCount; ++a) {
        for (var e = this.m_contacts[a], b = c[a], f = 0; f < b.pointCount; ++f) R.s_impulse.normalImpulses[f] = b.points[f].normalImpulse, R.s_impulse.tangentImpulses[f] = b.points[f].tangentImpulse;
        this.m_listener.PostSolve(e, R.s_impulse);
      }
    };
    R.prototype.AddBody = function (c) {
      c.m_islandIndex = this.m_bodyCount;
      this.m_bodies[this.m_bodyCount++] = c;
    };
    R.prototype.AddContact = function (c) {
      this.m_contacts[this.m_contactCount++] = c;
    };
    R.prototype.AddJoint = function (c) {
      this.m_joints[this.m_jointCount++] = c;
    };
    l.postDefs.push(function () {
      l.Dynamics.b2Island.s_impulse = new J();
    });
    e.b2TimeStep = function () {};
    e.prototype.Set = function (c) {
      this.dt = c.dt;
      this.inv_dt = c.inv_dt;
      this.positionIterations = c.positionIterations;
      this.velocityIterations = c.velocityIterations;
      this.warmStarting = c.warmStarting;
    };
    r.b2World = function () {
      this.s_stack = new D();
      this.m_contactManager = new Q();
      this.m_contactSolver = new y();
      this.m_island = new R();
    };
    r.prototype.b2World = function (c, a) {
      this.m_controllerList = this.m_jointList = this.m_contactList = this.m_bodyList = this.m_debugDraw = this.m_destructionListener = null;
      this.m_controllerCount = this.m_jointCount = this.m_contactCount = this.m_bodyCount = 0;
      r.m_warmStarting = !0;
      r.m_continuousPhysics = !0;
      this.m_allowSleep = a;
      this.m_gravity = c;
      this.m_inv_dt0 = 0;
      this.m_contactManager.m_world = this;
      c = new P();
      this.m_groundBody = this.CreateBody(c);
    };
    r.prototype.SetDestructionListener = function (c) {
      this.m_destructionListener = c;
    };
    r.prototype.SetContactFilter = function (c) {
      this.m_contactManager.m_contactFilter = c;
    };
    r.prototype.SetContactListener = function (c) {
      this.m_contactManager.m_contactListener = c;
    };
    r.prototype.SetDebugDraw = function (c) {
      this.m_debugDraw = c;
    };
    r.prototype.SetBroadPhase = function (c) {
      var a = this.m_contactManager.m_broadPhase;
      this.m_contactManager.m_broadPhase = c;
      for (var e = this.m_bodyList; e; e = e.m_next) for (var b = e.m_fixtureList; b; b = b.m_next) b.m_proxy = c.CreateProxy(a.GetFatAABB(b.m_proxy), b);
    };
    r.prototype.Validate = function () {
      this.m_contactManager.m_broadPhase.Validate();
    };
    r.prototype.GetProxyCount = function () {
      return this.m_contactManager.m_broadPhase.GetProxyCount();
    };
    r.prototype.CreateBody = function (c) {
      if (1 == this.IsLocked()) return null;
      c = new d(c, this);
      c.m_prev = null;
      if (c.m_next = this.m_bodyList) this.m_bodyList.m_prev = c;
      this.m_bodyList = c;
      ++this.m_bodyCount;
      return c;
    };
    r.prototype.DestroyBody = function (c) {
      if (1 != this.IsLocked()) {
        for (var a = c.m_jointList; a;) {
          var e = a;
          a = a.next;
          this.m_destructionListener && this.m_destructionListener.SayGoodbyeJoint(e.joint);
          this.DestroyJoint(e.joint);
        }
        for (a = c.m_controllerList; a;) e = a, a = a.nextController, e.controller.RemoveBody(c);
        for (a = c.m_contactList; a;) e = a, a = a.next, this.m_contactManager.Destroy(e.contact);
        c.m_contactList = null;
        for (a = c.m_fixtureList; a;) e = a, a = a.m_next, this.m_destructionListener && this.m_destructionListener.SayGoodbyeFixture(e), e.DestroyProxy(this.m_contactManager.m_broadPhase), e.Destroy();
        c.m_fixtureList = null;
        c.m_fixtureCount = 0;
        c.m_prev && (c.m_prev.m_next = c.m_next);
        c.m_next && (c.m_next.m_prev = c.m_prev);
        c == this.m_bodyList && (this.m_bodyList = c.m_next);
        --this.m_bodyCount;
      }
    };
    r.prototype.CreateJoint = function (c) {
      var a = z.Create(c, null);
      a.m_prev = null;
      if (a.m_next = this.m_jointList) this.m_jointList.m_prev = a;
      this.m_jointList = a;
      ++this.m_jointCount;
      a.m_edgeA.joint = a;
      a.m_edgeA.other = a.m_bodyB;
      a.m_edgeA.prev = null;
      if (a.m_edgeA.next = a.m_bodyA.m_jointList) a.m_bodyA.m_jointList.prev = a.m_edgeA;
      a.m_bodyA.m_jointList = a.m_edgeA;
      a.m_edgeB.joint = a;
      a.m_edgeB.other = a.m_bodyA;
      a.m_edgeB.prev = null;
      if (a.m_edgeB.next = a.m_bodyB.m_jointList) a.m_bodyB.m_jointList.prev = a.m_edgeB;
      a.m_bodyB.m_jointList = a.m_edgeB;
      var e = c.bodyA,
        b = c.bodyB;
      if (0 == c.collideConnected) for (c = b.GetContactList(); c;) c.other == e && c.contact.FlagForFiltering(), c = c.next;
      return a;
    };
    r.prototype.DestroyJoint = function (c) {
      var a = c.m_collideConnected;
      c.m_prev && (c.m_prev.m_next = c.m_next);
      c.m_next && (c.m_next.m_prev = c.m_prev);
      c == this.m_jointList && (this.m_jointList = c.m_next);
      var e = c.m_bodyA,
        b = c.m_bodyB;
      e.SetAwake(!0);
      b.SetAwake(!0);
      c.m_edgeA.prev && (c.m_edgeA.prev.next = c.m_edgeA.next);
      c.m_edgeA.next && (c.m_edgeA.next.prev = c.m_edgeA.prev);
      c.m_edgeA == e.m_jointList && (e.m_jointList = c.m_edgeA.next);
      c.m_edgeA.prev = null;
      c.m_edgeA.next = null;
      c.m_edgeB.prev && (c.m_edgeB.prev.next = c.m_edgeB.next);
      c.m_edgeB.next && (c.m_edgeB.next.prev = c.m_edgeB.prev);
      c.m_edgeB == b.m_jointList && (b.m_jointList = c.m_edgeB.next);
      c.m_edgeB.prev = null;
      c.m_edgeB.next = null;
      z.Destroy(c, null);
      --this.m_jointCount;
      if (0 == a) for (c = b.GetContactList(); c;) c.other == e && c.contact.FlagForFiltering(), c = c.next;
    };
    r.prototype.AddController = function (c) {
      c.m_next = this.m_controllerList;
      c.m_prev = null;
      this.m_controllerList = c;
      c.m_world = this;
      this.m_controllerCount++;
      return c;
    };
    r.prototype.RemoveController = function (c) {
      c.m_prev && (c.m_prev.m_next = c.m_next);
      c.m_next && (c.m_next.m_prev = c.m_prev);
      this.m_controllerList == c && (this.m_controllerList = c.m_next);
      this.m_controllerCount--;
    };
    r.prototype.CreateController = function (c) {
      if (c.m_world != this) throw Error("Controller can only be a member of one world");
      c.m_next = this.m_controllerList;
      c.m_prev = null;
      this.m_controllerList && (this.m_controllerList.m_prev = c);
      this.m_controllerList = c;
      ++this.m_controllerCount;
      c.m_world = this;
      return c;
    };
    r.prototype.DestroyController = function (c) {
      c.Clear();
      c.m_next && (c.m_next.m_prev = c.m_prev);
      c.m_prev && (c.m_prev.m_next = c.m_next);
      c == this.m_controllerList && (this.m_controllerList = c.m_next);
      --this.m_controllerCount;
    };
    r.prototype.SetWarmStarting = function (c) {
      r.m_warmStarting = c;
    };
    r.prototype.SetContinuousPhysics = function (c) {
      r.m_continuousPhysics = c;
    };
    r.prototype.GetBodyCount = function () {
      return this.m_bodyCount;
    };
    r.prototype.GetJointCount = function () {
      return this.m_jointCount;
    };
    r.prototype.GetContactCount = function () {
      return this.m_contactCount;
    };
    r.prototype.SetGravity = function (c) {
      this.m_gravity = c;
    };
    r.prototype.GetGravity = function () {
      return this.m_gravity;
    };
    r.prototype.GetGroundBody = function () {
      return this.m_groundBody;
    };
    r.prototype.Step = function (c, a, e) {
      void 0 === c && (c = 0);
      void 0 === a && (a = 0);
      void 0 === e && (e = 0);
      this.m_flags & r.e_newFixture && (this.m_contactManager.FindNewContacts(), this.m_flags &= ~r.e_newFixture);
      this.m_flags |= r.e_locked;
      var b = r.s_timestep2;
      b.dt = c;
      b.velocityIterations = a;
      b.positionIterations = e;
      b.inv_dt = 0 < c ? 1 / c : 0;
      b.dtRatio = this.m_inv_dt0 * c;
      b.warmStarting = r.m_warmStarting;
      this.m_contactManager.Collide();
      0 < b.dt && this.Solve(b);
      r.m_continuousPhysics && 0 < b.dt && this.SolveTOI(b);
      0 < b.dt && (this.m_inv_dt0 = b.inv_dt);
      this.m_flags &= ~r.e_locked;
    };
    r.prototype.ClearForces = function () {
      for (var c = this.m_bodyList; c; c = c.m_next) c.m_force.SetZero(), c.m_torque = 0;
    };
    r.prototype.DrawDebugData = function () {
      if (null != this.m_debugDraw) {
        this.m_debugDraw.m_sprite.graphics.clear();
        var c = this.m_debugDraw.GetFlags(),
          a,
          e;
        new p();
        new p();
        new p();
        new u();
        new u();
        new p();
        new p();
        new p();
        new p();
        var b = new h(0, 0, 0);
        if (c & B.e_shapeBit) for (a = this.m_bodyList; a; a = a.m_next) {
          var f = a.m_xf;
          for (e = a.GetFixtureList(); e; e = e.m_next) {
            var y = e.GetShape();
            0 == a.IsActive() ? b.Set(.5, .5, .3) : a.GetType() == d.b2_staticBody ? b.Set(.5, .9, .5) : a.GetType() == d.b2_kinematicBody ? b.Set(.5, .5, .9) : 0 == a.IsAwake() ? b.Set(.6, .6, .6) : b.Set(.9, .7, .7);
            this.DrawShape(y, f, b);
          }
        }
        if (c & B.e_jointBit) for (a = this.m_jointList; a; a = a.m_next) this.DrawJoint(a);
        if (c & B.e_controllerBit) for (a = this.m_controllerList; a; a = a.m_next) a.Draw(this.m_debugDraw);
        if (c & B.e_pairBit) for (b.Set(.3, .9, .9), a = this.m_contactManager.m_contactList; a; a = a.GetNext()) y = a.GetFixtureA(), e = a.GetFixtureB(), y = y.GetAABB().GetCenter(), e = e.GetAABB().GetCenter(), this.m_debugDraw.DrawSegment(y, e, b);
        if (c & B.e_aabbBit) for (y = this.m_contactManager.m_broadPhase, f = [new p(), new p(), new p(), new p()], a = this.m_bodyList; a; a = a.GetNext()) if (0 != a.IsActive()) for (e = a.GetFixtureList(); e; e = e.GetNext()) {
          var z = y.GetFatAABB(e.m_proxy);
          f[0].Set(z.lowerBound.x, z.lowerBound.y);
          f[1].Set(z.upperBound.x, z.lowerBound.y);
          f[2].Set(z.upperBound.x, z.upperBound.y);
          f[3].Set(z.lowerBound.x, z.upperBound.y);
          this.m_debugDraw.DrawPolygon(f, 4, b);
        }
        if (c & B.e_centerOfMassBit) for (a = this.m_bodyList; a; a = a.m_next) f = r.s_xf, f.R = a.m_xf.R, f.position = a.GetWorldCenter(), this.m_debugDraw.DrawTransform(f);
      }
    };
    r.prototype.QueryAABB = function (a, e) {
      var c = this.m_contactManager.m_broadPhase;
      c.Query(function (e) {
        return a(c.GetUserData(e));
      }, e);
    };
    r.prototype.QueryShape = function (a, e, b) {
      void 0 === b && (b = null);
      null == b && (b = new n(), b.SetIdentity());
      var c = this.m_contactManager.m_broadPhase,
        f = new u();
      e.ComputeAABB(f, b);
      c.Query(function (f) {
        f = c.GetUserData(f) instanceof L ? c.GetUserData(f) : null;
        return T.TestOverlap(e, b, f.GetShape(), f.GetBody().GetTransform()) ? a(f) : !0;
      }, f);
    };
    r.prototype.QueryPoint = function (a, e) {
      var c = this.m_contactManager.m_broadPhase,
        b = new u();
      b.lowerBound.Set(e.x - g.b2_linearSlop, e.y - g.b2_linearSlop);
      b.upperBound.Set(e.x + g.b2_linearSlop, e.y + g.b2_linearSlop);
      c.Query(function (b) {
        b = c.GetUserData(b) instanceof L ? c.GetUserData(b) : null;
        return b.TestPoint(e) ? a(b) : !0;
      }, b);
    };
    r.prototype.RayCast = function (a, e, b) {
      var c = this.m_contactManager.m_broadPhase,
        f = new K(),
        k = new O(e, b);
      c.RayCast(function (k, r) {
        r = c.GetUserData(r);
        r = r instanceof L ? r : null;
        if (r.RayCast(f, k)) {
          k = f.fraction;
          var y = new p((1 - k) * e.x + k * b.x, (1 - k) * e.y + k * b.y);
          return a(r, y, f.normal, k);
        }
        return k.maxFraction;
      }, k);
    };
    r.prototype.RayCastOne = function (a, e) {
      var c;
      this.RayCast(function (a, e, b, f) {
        void 0 === f && (f = 0);
        c = a;
        return f;
      }, a, e);
      return c;
    };
    r.prototype.RayCastAll = function (a, e) {
      var c = new D();
      this.RayCast(function (a) {
        c[c.length] = a;
        return 1;
      }, a, e);
      return c;
    };
    r.prototype.GetBodyList = function () {
      return this.m_bodyList;
    };
    r.prototype.GetJointList = function () {
      return this.m_jointList;
    };
    r.prototype.GetContactList = function () {
      return this.m_contactList;
    };
    r.prototype.IsLocked = function () {
      return 0 < (this.m_flags & r.e_locked);
    };
    r.prototype.Solve = function (a) {
      for (var c, e = this.m_controllerList; e; e = e.m_next) e.Step(a);
      e = this.m_island;
      e.Initialize(this.m_bodyCount, this.m_contactCount, this.m_jointCount, null, this.m_contactManager.m_contactListener, this.m_contactSolver);
      for (c = this.m_bodyList; c; c = c.m_next) c.m_flags &= ~d.e_islandFlag;
      for (var b = this.m_contactList; b; b = b.m_next) b.m_flags &= ~F.e_islandFlag;
      for (b = this.m_jointList; b; b = b.m_next) b.m_islandFlag = !1;
      parseInt(this.m_bodyCount);
      b = this.s_stack;
      for (var f = this.m_bodyList; f; f = f.m_next) if (!(f.m_flags & d.e_islandFlag) && 0 != f.IsAwake() && 0 != f.IsActive() && f.GetType() != d.b2_staticBody) {
        e.Clear();
        var r = 0;
        b[r++] = f;
        for (f.m_flags |= d.e_islandFlag; 0 < r;) if (c = b[--r], e.AddBody(c), 0 == c.IsAwake() && c.SetAwake(!0), c.GetType() != d.b2_staticBody) {
          for (var y, z = c.m_contactList; z; z = z.next) z.contact.m_flags & F.e_islandFlag || 1 == z.contact.IsSensor() || 0 == z.contact.IsEnabled() || 0 == z.contact.IsTouching() || (e.AddContact(z.contact), z.contact.m_flags |= F.e_islandFlag, y = z.other, y.m_flags & d.e_islandFlag || (b[r++] = y, y.m_flags |= d.e_islandFlag));
          for (c = c.m_jointList; c; c = c.next) 1 != c.joint.m_islandFlag && (y = c.other, 0 != y.IsActive() && (e.AddJoint(c.joint), c.joint.m_islandFlag = !0, y.m_flags & d.e_islandFlag || (b[r++] = y, y.m_flags |= d.e_islandFlag)));
        }
        e.Solve(a, this.m_gravity, this.m_allowSleep);
        for (r = 0; r < e.m_bodyCount; ++r) c = e.m_bodies[r], c.GetType() == d.b2_staticBody && (c.m_flags &= ~d.e_islandFlag);
      }
      for (r = 0; r < b.length && b[r]; ++r) b[r] = null;
      for (c = this.m_bodyList; c; c = c.m_next) 0 != c.IsAwake() && 0 != c.IsActive() && c.GetType() != d.b2_staticBody && c.SynchronizeFixtures();
      this.m_contactManager.FindNewContacts();
    };
    r.prototype.SolveTOI = function (c) {
      var a,
        e,
        b = this.m_island;
      b.Initialize(this.m_bodyCount, g.b2_maxTOIContactsPerIsland, g.b2_maxTOIJointsPerIsland, null, this.m_contactManager.m_contactListener, this.m_contactSolver);
      var f = r.s_queue;
      for (a = this.m_bodyList; a; a = a.m_next) a.m_flags &= ~d.e_islandFlag, a.m_sweep.t0 = 0;
      for (e = this.m_contactList; e; e = e.m_next) e.m_flags &= ~(F.e_toiFlag | F.e_islandFlag);
      for (e = this.m_jointList; e; e = e.m_next) e.m_islandFlag = !1;
      for (;;) {
        var y = null,
          z = 1;
        for (e = this.m_contactList; e; e = e.m_next) if (1 != e.IsSensor() && 0 != e.IsEnabled() && 0 != e.IsContinuous()) {
          if (e.m_flags & F.e_toiFlag) a = e.m_toi;else {
            a = e.m_fixtureA;
            var h = e.m_fixtureB;
            a = a.m_body;
            h = h.m_body;
            if (!(a.GetType() == d.b2_dynamicBody && 0 != a.IsAwake() || h.GetType() == d.b2_dynamicBody && 0 != h.IsAwake())) continue;
            var N = a.m_sweep.t0;
            a.m_sweep.t0 < h.m_sweep.t0 ? (N = h.m_sweep.t0, a.m_sweep.Advance(N)) : h.m_sweep.t0 < a.m_sweep.t0 && (N = a.m_sweep.t0, h.m_sweep.Advance(N));
            a = e.ComputeTOI(a.m_sweep, h.m_sweep);
            g.b2Assert(0 <= a && 1 >= a);
            0 < a && 1 > a && (a = (1 - a) * N + a, 1 < a && (a = 1));
            e.m_toi = a;
            e.m_flags |= F.e_toiFlag;
          }
          Number.MIN_VALUE < a && a < z && (y = e, z = a);
        }
        if (null == y || 1 - 100 * Number.MIN_VALUE < z) break;
        a = y.m_fixtureA;
        h = y.m_fixtureB;
        a = a.m_body;
        h = h.m_body;
        r.s_backupA.Set(a.m_sweep);
        r.s_backupB.Set(h.m_sweep);
        a.Advance(z);
        h.Advance(z);
        y.Update(this.m_contactManager.m_contactListener);
        y.m_flags &= ~F.e_toiFlag;
        if (1 == y.IsSensor() || 0 == y.IsEnabled()) a.m_sweep.Set(r.s_backupA), h.m_sweep.Set(r.s_backupB), a.SynchronizeTransform(), h.SynchronizeTransform();else if (0 != y.IsTouching()) {
          a.GetType() != d.b2_dynamicBody && (a = h);
          b.Clear();
          y = e = 0;
          f[e + y++] = a;
          for (a.m_flags |= d.e_islandFlag; 0 < y;) if (a = f[e++], --y, b.AddBody(a), 0 == a.IsAwake() && a.SetAwake(!0), a.GetType() == d.b2_dynamicBody) {
            for (h = a.m_contactList; h && b.m_contactCount != b.m_contactCapacity; h = h.next) h.contact.m_flags & F.e_islandFlag || 1 == h.contact.IsSensor() || 0 == h.contact.IsEnabled() || 0 == h.contact.IsTouching() || (b.AddContact(h.contact), h.contact.m_flags |= F.e_islandFlag, N = h.other, N.m_flags & d.e_islandFlag || (N.GetType() != d.b2_staticBody && (N.Advance(z), N.SetAwake(!0)), f[e + y] = N, ++y, N.m_flags |= d.e_islandFlag));
            for (a = a.m_jointList; a; a = a.next) b.m_jointCount != b.m_jointCapacity && 1 != a.joint.m_islandFlag && (N = a.other, 0 != N.IsActive() && (b.AddJoint(a.joint), a.joint.m_islandFlag = !0, N.m_flags & d.e_islandFlag || (N.GetType() != d.b2_staticBody && (N.Advance(z), N.SetAwake(!0)), f[e + y] = N, ++y, N.m_flags |= d.e_islandFlag)));
          }
          e = r.s_timestep;
          e.warmStarting = !1;
          e.dt = (1 - z) * c.dt;
          e.inv_dt = 1 / e.dt;
          e.dtRatio = 0;
          e.velocityIterations = c.velocityIterations;
          e.positionIterations = c.positionIterations;
          b.SolveTOI(e);
          for (z = 0; z < b.m_bodyCount; ++z) if (a = b.m_bodies[z], a.m_flags &= ~d.e_islandFlag, 0 != a.IsAwake() && a.GetType() == d.b2_dynamicBody) for (a.SynchronizeFixtures(), h = a.m_contactList; h; h = h.next) h.contact.m_flags &= ~F.e_toiFlag;
          for (z = 0; z < b.m_contactCount; ++z) e = b.m_contacts[z], e.m_flags &= ~(F.e_toiFlag | F.e_islandFlag);
          for (z = 0; z < b.m_jointCount; ++z) e = b.m_joints[z], e.m_islandFlag = !1;
          this.m_contactManager.FindNewContacts();
        }
      }
    };
    r.prototype.DrawJoint = function (a) {
      var c = a.GetBodyA(),
        e = a.GetBodyB(),
        b = c.m_xf.position,
        f = e.m_xf.position,
        y = a.GetAnchorA(),
        d = a.GetAnchorB(),
        h = r.s_jointColor;
      switch (a.m_type) {
        case z.e_distanceJoint:
          this.m_debugDraw.DrawSegment(y, d, h);
          break;
        case z.e_pulleyJoint:
          c = a instanceof N ? a : null;
          a = c.GetGroundAnchorA();
          c = c.GetGroundAnchorB();
          this.m_debugDraw.DrawSegment(a, y, h);
          this.m_debugDraw.DrawSegment(c, d, h);
          this.m_debugDraw.DrawSegment(a, c, h);
          break;
        case z.e_mouseJoint:
          this.m_debugDraw.DrawSegment(y, d, h);
          break;
        default:
          c != this.m_groundBody && this.m_debugDraw.DrawSegment(b, y, h), this.m_debugDraw.DrawSegment(y, d, h), e != this.m_groundBody && this.m_debugDraw.DrawSegment(f, d, h);
      }
    };
    r.prototype.DrawShape = function (c, e, b) {
      switch (c.m_type) {
        case T.e_circleShape:
          c = c instanceof G ? c : null;
          var f = a.MulX(e, c.m_p);
          this.m_debugDraw.DrawSolidCircle(f, c.m_radius, e.R.col1, b);
          break;
        case T.e_polygonShape:
          f = c instanceof S ? c : null;
          c = parseInt(f.GetVertexCount());
          var r = f.GetVertices(),
            k = new D(c);
          for (f = 0; f < c; ++f) k[f] = a.MulX(e, r[f]);
          this.m_debugDraw.DrawSolidPolygon(k, c, b);
          break;
        case T.e_edgeShape:
          c = c instanceof A ? c : null, this.m_debugDraw.DrawSegment(a.MulX(e, c.GetVertex1()), a.MulX(e, c.GetVertex2()), b);
      }
    };
    l.postDefs.push(function () {
      l.Dynamics.b2World.s_timestep2 = new e();
      l.Dynamics.b2World.s_xf = new n();
      l.Dynamics.b2World.s_backupA = new b();
      l.Dynamics.b2World.s_backupB = new b();
      l.Dynamics.b2World.s_timestep = new e();
      l.Dynamics.b2World.s_queue = new D();
      l.Dynamics.b2World.s_jointColor = new h(.5, .8, .8);
      l.Dynamics.b2World.e_newFixture = 1;
      l.Dynamics.b2World.e_locked = 2;
    });
  })();
  (function () {
    var a = l.Collision.Shapes.b2CircleShape,
      b = l.Collision.Shapes.b2EdgeShape,
      n = l.Collision.Shapes.b2PolygonShape,
      p = l.Collision.Shapes.b2Shape,
      h = l.Dynamics.Contacts.b2CircleContact,
      g = l.Dynamics.Contacts.b2Contact,
      u = l.Dynamics.Contacts.b2ContactConstraint,
      m = l.Dynamics.Contacts.b2ContactConstraintPoint,
      w = l.Dynamics.Contacts.b2ContactEdge,
      O = l.Dynamics.Contacts.b2ContactFactory,
      K = l.Dynamics.Contacts.b2ContactRegister,
      G = l.Dynamics.Contacts.b2ContactResult,
      A = l.Dynamics.Contacts.b2ContactSolver,
      x = l.Dynamics.Contacts.b2EdgeAndCircleContact,
      S = l.Dynamics.Contacts.b2NullContact,
      T = l.Dynamics.Contacts.b2PolyAndCircleContact,
      d = l.Dynamics.Contacts.b2PolyAndEdgeContact,
      P = l.Dynamics.Contacts.b2PolygonContact,
      H = l.Dynamics.Contacts.b2PositionSolverManifold,
      J = l.Dynamics.b2Body,
      C = l.Dynamics.b2TimeStep,
      Q = l.Common.b2Settings,
      B = l.Common.Math.b2Mat22,
      V = l.Common.Math.b2Math,
      I = l.Common.Math.b2Vec2,
      L = l.Collision.b2Collision,
      W = l.Collision.b2ContactID,
      R = l.Collision.b2Manifold,
      e = l.Collision.b2TimeOfImpact,
      r = l.Collision.b2TOIInput,
      F = l.Collision.b2WorldManifold;
    l.inherit(h, l.Dynamics.Contacts.b2Contact);
    h.prototype.__super = l.Dynamics.Contacts.b2Contact.prototype;
    h.b2CircleContact = function () {
      l.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    h.Create = function () {
      return new h();
    };
    h.Destroy = function () {};
    h.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
    };
    h.prototype.Evaluate = function () {
      var e = this.m_fixtureA.GetBody(),
        b = this.m_fixtureB.GetBody();
      L.CollideCircles(this.m_manifold, this.m_fixtureA.GetShape() instanceof a ? this.m_fixtureA.GetShape() : null, e.m_xf, this.m_fixtureB.GetShape() instanceof a ? this.m_fixtureB.GetShape() : null, b.m_xf);
    };
    g.b2Contact = function () {
      this.m_nodeA = new w();
      this.m_nodeB = new w();
      this.m_manifold = new R();
      this.m_oldManifold = new R();
    };
    g.prototype.GetManifold = function () {
      return this.m_manifold;
    };
    g.prototype.GetWorldManifold = function (a) {
      var e = this.m_fixtureA.GetBody(),
        b = this.m_fixtureB.GetBody(),
        f = this.m_fixtureA.GetShape(),
        c = this.m_fixtureB.GetShape();
      a.Initialize(this.m_manifold, e.GetTransform(), f.m_radius, b.GetTransform(), c.m_radius);
    };
    g.prototype.IsTouching = function () {
      return (this.m_flags & g.e_touchingFlag) == g.e_touchingFlag;
    };
    g.prototype.IsContinuous = function () {
      return (this.m_flags & g.e_continuousFlag) == g.e_continuousFlag;
    };
    g.prototype.SetSensor = function (a) {
      this.m_flags = a ? this.m_flags | g.e_sensorFlag : this.m_flags & ~g.e_sensorFlag;
    };
    g.prototype.IsSensor = function () {
      return (this.m_flags & g.e_sensorFlag) == g.e_sensorFlag;
    };
    g.prototype.SetEnabled = function (a) {
      this.m_flags = a ? this.m_flags | g.e_enabledFlag : this.m_flags & ~g.e_enabledFlag;
    };
    g.prototype.IsEnabled = function () {
      return (this.m_flags & g.e_enabledFlag) == g.e_enabledFlag;
    };
    g.prototype.GetNext = function () {
      return this.m_next;
    };
    g.prototype.GetFixtureA = function () {
      return this.m_fixtureA;
    };
    g.prototype.GetFixtureB = function () {
      return this.m_fixtureB;
    };
    g.prototype.FlagForFiltering = function () {
      this.m_flags |= g.e_filterFlag;
    };
    g.prototype.b2Contact = function () {};
    g.prototype.Reset = function (a, e) {
      void 0 === a && (a = null);
      void 0 === e && (e = null);
      this.m_flags = g.e_enabledFlag;
      if (a && e) {
        if (a.IsSensor() || e.IsSensor()) this.m_flags |= g.e_sensorFlag;
        var b = a.GetBody(),
          f = e.GetBody();
        if (b.GetType() != J.b2_dynamicBody || b.IsBullet() || f.GetType() != J.b2_dynamicBody || f.IsBullet()) this.m_flags |= g.e_continuousFlag;
        this.m_fixtureA = a;
        this.m_fixtureB = e;
        this.m_manifold.m_pointCount = 0;
        this.m_next = this.m_prev = null;
        this.m_nodeA.contact = null;
        this.m_nodeA.prev = null;
        this.m_nodeA.next = null;
        this.m_nodeA.other = null;
        this.m_nodeB.contact = null;
        this.m_nodeB.prev = null;
        this.m_nodeB.next = null;
        this.m_nodeB.other = null;
      } else this.m_fixtureB = this.m_fixtureA = null;
    };
    g.prototype.Update = function (a) {
      var e = this.m_oldManifold;
      this.m_oldManifold = this.m_manifold;
      this.m_manifold = e;
      this.m_flags |= g.e_enabledFlag;
      var b = !1;
      e = (this.m_flags & g.e_touchingFlag) == g.e_touchingFlag;
      var f = this.m_fixtureA.m_body,
        c = this.m_fixtureB.m_body,
        r = this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
      if (this.m_flags & g.e_sensorFlag) r && (b = this.m_fixtureA.GetShape(), r = this.m_fixtureB.GetShape(), f = f.GetTransform(), c = c.GetTransform(), b = p.TestOverlap(b, f, r, c)), this.m_manifold.m_pointCount = 0;else {
        f.GetType() != J.b2_dynamicBody || f.IsBullet() || c.GetType() != J.b2_dynamicBody || c.IsBullet() ? this.m_flags |= g.e_continuousFlag : this.m_flags &= ~g.e_continuousFlag;
        if (r) for (this.Evaluate(), b = 0 < this.m_manifold.m_pointCount, r = 0; r < this.m_manifold.m_pointCount; ++r) {
          var d = this.m_manifold.m_points[r];
          d.m_normalImpulse = 0;
          d.m_tangentImpulse = 0;
          for (var q = d.m_id, h = 0; h < this.m_oldManifold.m_pointCount; ++h) {
            var F = this.m_oldManifold.m_points[h];
            if (F.m_id.key == q.key) {
              d.m_normalImpulse = F.m_normalImpulse;
              d.m_tangentImpulse = F.m_tangentImpulse;
              break;
            }
          }
        } else this.m_manifold.m_pointCount = 0;
        b != e && (f.SetAwake(!0), c.SetAwake(!0));
      }
      this.m_flags = b ? this.m_flags | g.e_touchingFlag : this.m_flags & ~g.e_touchingFlag;
      0 == e && 1 == b && a.BeginContact(this);
      1 == e && 0 == b && a.EndContact(this);
      0 == (this.m_flags & g.e_sensorFlag) && a.PreSolve(this, this.m_oldManifold);
    };
    g.prototype.Evaluate = function () {};
    g.prototype.ComputeTOI = function (a, b) {
      g.s_input.proxyA.Set(this.m_fixtureA.GetShape());
      g.s_input.proxyB.Set(this.m_fixtureB.GetShape());
      g.s_input.sweepA = a;
      g.s_input.sweepB = b;
      g.s_input.tolerance = Q.b2_linearSlop;
      return e.TimeOfImpact(g.s_input);
    };
    l.postDefs.push(function () {
      l.Dynamics.Contacts.b2Contact.e_sensorFlag = 1;
      l.Dynamics.Contacts.b2Contact.e_continuousFlag = 2;
      l.Dynamics.Contacts.b2Contact.e_islandFlag = 4;
      l.Dynamics.Contacts.b2Contact.e_toiFlag = 8;
      l.Dynamics.Contacts.b2Contact.e_touchingFlag = 16;
      l.Dynamics.Contacts.b2Contact.e_enabledFlag = 32;
      l.Dynamics.Contacts.b2Contact.e_filterFlag = 64;
      l.Dynamics.Contacts.b2Contact.s_input = new r();
    });
    u.b2ContactConstraint = function () {
      this.localPlaneNormal = new I();
      this.localPoint = new I();
      this.normal = new I();
      this.normalMass = new B();
      this.K = new B();
    };
    u.prototype.b2ContactConstraint = function () {
      this.points = new D(Q.b2_maxManifoldPoints);
      for (var a = 0; a < Q.b2_maxManifoldPoints; a++) this.points[a] = new m();
    };
    m.b2ContactConstraintPoint = function () {
      this.localPoint = new I();
      this.rA = new I();
      this.rB = new I();
    };
    w.b2ContactEdge = function () {};
    O.b2ContactFactory = function () {};
    O.prototype.b2ContactFactory = function (a) {
      this.m_allocator = a;
      this.InitializeRegisters();
    };
    O.prototype.AddType = function (a, e, b, r) {
      void 0 === b && (b = 0);
      void 0 === r && (r = 0);
      this.m_registers[b][r].createFcn = a;
      this.m_registers[b][r].destroyFcn = e;
      this.m_registers[b][r].primary = !0;
      b != r && (this.m_registers[r][b].createFcn = a, this.m_registers[r][b].destroyFcn = e, this.m_registers[r][b].primary = !1);
    };
    O.prototype.InitializeRegisters = function () {
      this.m_registers = new D(p.e_shapeTypeCount);
      for (var a = 0; a < p.e_shapeTypeCount; a++) {
        this.m_registers[a] = new D(p.e_shapeTypeCount);
        for (var e = 0; e < p.e_shapeTypeCount; e++) this.m_registers[a][e] = new K();
      }
      this.AddType(h.Create, h.Destroy, p.e_circleShape, p.e_circleShape);
      this.AddType(T.Create, T.Destroy, p.e_polygonShape, p.e_circleShape);
      this.AddType(P.Create, P.Destroy, p.e_polygonShape, p.e_polygonShape);
      this.AddType(x.Create, x.Destroy, p.e_edgeShape, p.e_circleShape);
      this.AddType(d.Create, d.Destroy, p.e_polygonShape, p.e_edgeShape);
    };
    O.prototype.Create = function (a, e) {
      var b = parseInt(a.GetType()),
        f = parseInt(e.GetType());
      b = this.m_registers[b][f];
      if (b.pool) return f = b.pool, b.pool = f.m_next, b.poolCount--, f.Reset(a, e), f;
      f = b.createFcn;
      return null != f ? (b.primary ? (f = f(this.m_allocator), f.Reset(a, e)) : (f = f(this.m_allocator), f.Reset(e, a)), f) : null;
    };
    O.prototype.Destroy = function (a) {
      0 < a.m_manifold.m_pointCount && (a.m_fixtureA.m_body.SetAwake(!0), a.m_fixtureB.m_body.SetAwake(!0));
      var e = parseInt(a.m_fixtureA.GetType()),
        b = parseInt(a.m_fixtureB.GetType());
      e = this.m_registers[e][b];
      e.poolCount++;
      a.m_next = e.pool;
      e.pool = a;
      e = e.destroyFcn;
      e(a, this.m_allocator);
    };
    K.b2ContactRegister = function () {};
    G.b2ContactResult = function () {
      this.position = new I();
      this.normal = new I();
      this.id = new W();
    };
    A.b2ContactSolver = function () {
      this.m_step = new C();
      this.m_constraints = new D();
    };
    A.prototype.b2ContactSolver = function () {};
    A.prototype.Initialize = function (a, e, b, r) {
      void 0 === b && (b = 0);
      this.m_step.Set(a);
      this.m_allocator = r;
      for (this.m_constraintCount = b; this.m_constraints.length < this.m_constraintCount;) this.m_constraints[this.m_constraints.length] = new u();
      for (a = 0; a < b; ++a) {
        var c = e[a];
        r = c.m_fixtureA;
        var f = c.m_fixtureB,
          d = r.m_shape.m_radius,
          y = f.m_shape.m_radius,
          z = r.m_body,
          h = f.m_body,
          g = c.GetManifold(),
          F = Q.b2MixFriction(r.GetFriction(), f.GetFriction()),
          p = Q.b2MixRestitution(r.GetRestitution(), f.GetRestitution()),
          n = z.m_linearVelocity.x,
          m = z.m_linearVelocity.y,
          N = h.m_linearVelocity.x,
          x = h.m_linearVelocity.y,
          w = z.m_angularVelocity,
          G = h.m_angularVelocity;
        Q.b2Assert(0 < g.m_pointCount);
        A.s_worldManifold.Initialize(g, z.m_xf, d, h.m_xf, y);
        f = A.s_worldManifold.m_normal.x;
        c = A.s_worldManifold.m_normal.y;
        r = this.m_constraints[a];
        r.bodyA = z;
        r.bodyB = h;
        r.manifold = g;
        r.normal.x = f;
        r.normal.y = c;
        r.pointCount = g.m_pointCount;
        r.friction = F;
        r.restitution = p;
        r.localPlaneNormal.x = g.m_localPlaneNormal.x;
        r.localPlaneNormal.y = g.m_localPlaneNormal.y;
        r.localPoint.x = g.m_localPoint.x;
        r.localPoint.y = g.m_localPoint.y;
        r.radius = d + y;
        r.type = g.m_type;
        for (d = 0; d < r.pointCount; ++d) {
          F = g.m_points[d];
          y = r.points[d];
          y.normalImpulse = F.m_normalImpulse;
          y.tangentImpulse = F.m_tangentImpulse;
          y.localPoint.SetV(F.m_localPoint);
          F = y.rA.x = A.s_worldManifold.m_points[d].x - z.m_sweep.c.x;
          p = y.rA.y = A.s_worldManifold.m_points[d].y - z.m_sweep.c.y;
          var H = y.rB.x = A.s_worldManifold.m_points[d].x - h.m_sweep.c.x,
            B = y.rB.y = A.s_worldManifold.m_points[d].y - h.m_sweep.c.y,
            C = F * c - p * f,
            J = H * c - B * f;
          C *= C;
          J *= J;
          y.normalMass = 1 / (z.m_invMass + h.m_invMass + z.m_invI * C + h.m_invI * J);
          var I = z.m_mass * z.m_invMass + h.m_mass * h.m_invMass;
          I += z.m_mass * z.m_invI * C + h.m_mass * h.m_invI * J;
          y.equalizedMass = 1 / I;
          J = c;
          I = -f;
          C = F * I - p * J;
          J = H * I - B * J;
          C *= C;
          J *= J;
          y.tangentMass = 1 / (z.m_invMass + h.m_invMass + z.m_invI * C + h.m_invI * J);
          y.velocityBias = 0;
          F = r.normal.x * (N + -G * B - n - -w * p) + r.normal.y * (x + G * H - m - w * F);
          F < -Q.b2_velocityThreshold && (y.velocityBias += -r.restitution * F);
        }
        2 == r.pointCount && (x = r.points[0], N = r.points[1], g = z.m_invMass, z = z.m_invI, n = h.m_invMass, h = h.m_invI, m = x.rA.x * c - x.rA.y * f, x = x.rB.x * c - x.rB.y * f, w = N.rA.x * c - N.rA.y * f, N = N.rB.x * c - N.rB.y * f, f = g + n + z * m * m + h * x * x, c = g + n + z * w * w + h * N * N, h = g + n + z * m * w + h * x * N, f * f < 100 * (f * c - h * h) ? (r.K.col1.Set(f, h), r.K.col2.Set(h, c), r.K.GetInverse(r.normalMass)) : r.pointCount = 1);
      }
    };
    A.prototype.InitVelocityConstraints = function (a) {
      for (var e = 0; e < this.m_constraintCount; ++e) {
        var b = this.m_constraints[e],
          f = b.bodyA,
          c = b.bodyB,
          r = f.m_invMass,
          d = f.m_invI,
          h = c.m_invMass,
          g = c.m_invI,
          F = b.normal.x,
          p = b.normal.y,
          n = p,
          m = -F,
          x;
        if (a.warmStarting) {
          var u = b.pointCount;
          for (x = 0; x < u; ++x) {
            var A = b.points[x];
            A.normalImpulse *= a.dtRatio;
            A.tangentImpulse *= a.dtRatio;
            var w = A.normalImpulse * F + A.tangentImpulse * n,
              G = A.normalImpulse * p + A.tangentImpulse * m;
            f.m_angularVelocity -= d * (A.rA.x * G - A.rA.y * w);
            f.m_linearVelocity.x -= r * w;
            f.m_linearVelocity.y -= r * G;
            c.m_angularVelocity += g * (A.rB.x * G - A.rB.y * w);
            c.m_linearVelocity.x += h * w;
            c.m_linearVelocity.y += h * G;
          }
        } else for (u = b.pointCount, x = 0; x < u; ++x) f = b.points[x], f.normalImpulse = 0, f.tangentImpulse = 0;
      }
    };
    A.prototype.SolveVelocityConstraints = function () {
      for (var a, e, b, r, c, k, d, h, g, F, p = 0; p < this.m_constraintCount; ++p) {
        c = this.m_constraints[p];
        var n = c.bodyA,
          m = c.bodyB,
          x = n.m_angularVelocity,
          A = m.m_angularVelocity,
          u = n.m_linearVelocity,
          w = m.m_linearVelocity,
          G = n.m_invMass,
          H = n.m_invI,
          B = m.m_invMass,
          J = m.m_invI;
        h = c.normal.x;
        var C = g = c.normal.y;
        F = -h;
        d = c.friction;
        for (a = 0; a < c.pointCount; a++) e = c.points[a], b = w.x - A * e.rB.y - u.x + x * e.rA.y, r = w.y + A * e.rB.x - u.y - x * e.rA.x, b = b * C + r * F, b = e.tangentMass * -b, r = d * e.normalImpulse, r = V.Clamp(e.tangentImpulse + b, -r, r), b = r - e.tangentImpulse, k = b * C, b *= F, u.x -= G * k, u.y -= G * b, x -= H * (e.rA.x * b - e.rA.y * k), w.x += B * k, w.y += B * b, A += J * (e.rB.x * b - e.rB.y * k), e.tangentImpulse = r;
        parseInt(c.pointCount);
        if (1 == c.pointCount) e = c.points[0], b = w.x + -A * e.rB.y - u.x - -x * e.rA.y, r = w.y + A * e.rB.x - u.y - x * e.rA.x, c = b * h + r * g, b = -e.normalMass * (c - e.velocityBias), r = e.normalImpulse + b, r = 0 < r ? r : 0, b = r - e.normalImpulse, k = b * h, b *= g, u.x -= G * k, u.y -= G * b, x -= H * (e.rA.x * b - e.rA.y * k), w.x += B * k, w.y += B * b, A += J * (e.rB.x * b - e.rB.y * k), e.normalImpulse = r;else {
          e = c.points[0];
          a = c.points[1];
          b = e.normalImpulse;
          d = a.normalImpulse;
          var I = (w.x - A * e.rB.y - u.x + x * e.rA.y) * h + (w.y + A * e.rB.x - u.y - x * e.rA.x) * g,
            S = (w.x - A * a.rB.y - u.x + x * a.rA.y) * h + (w.y + A * a.rB.x - u.y - x * a.rA.x) * g;
          r = I - e.velocityBias;
          k = S - a.velocityBias;
          F = c.K;
          r -= F.col1.x * b + F.col2.x * d;
          for (k -= F.col1.y * b + F.col2.y * d;;) {
            F = c.normalMass;
            C = -(F.col1.x * r + F.col2.x * k);
            F = -(F.col1.y * r + F.col2.y * k);
            if (0 <= C && 0 <= F) {
              b = C - b;
              d = F - d;
              c = b * h;
              b *= g;
              h *= d;
              g *= d;
              u.x -= G * (c + h);
              u.y -= G * (b + g);
              x -= H * (e.rA.x * b - e.rA.y * c + a.rA.x * g - a.rA.y * h);
              w.x += B * (c + h);
              w.y += B * (b + g);
              A += J * (e.rB.x * b - e.rB.y * c + a.rB.x * g - a.rB.y * h);
              e.normalImpulse = C;
              a.normalImpulse = F;
              break;
            }
            C = -e.normalMass * r;
            F = 0;
            S = c.K.col1.y * C + k;
            if (0 <= C && 0 <= S) {
              b = C - b;
              d = F - d;
              c = b * h;
              b *= g;
              h *= d;
              g *= d;
              u.x -= G * (c + h);
              u.y -= G * (b + g);
              x -= H * (e.rA.x * b - e.rA.y * c + a.rA.x * g - a.rA.y * h);
              w.x += B * (c + h);
              w.y += B * (b + g);
              A += J * (e.rB.x * b - e.rB.y * c + a.rB.x * g - a.rB.y * h);
              e.normalImpulse = C;
              a.normalImpulse = F;
              break;
            }
            C = 0;
            F = -a.normalMass * k;
            I = c.K.col2.x * F + r;
            if (0 <= F && 0 <= I) {
              b = C - b;
              d = F - d;
              c = b * h;
              b *= g;
              h *= d;
              g *= d;
              u.x -= G * (c + h);
              u.y -= G * (b + g);
              x -= H * (e.rA.x * b - e.rA.y * c + a.rA.x * g - a.rA.y * h);
              w.x += B * (c + h);
              w.y += B * (b + g);
              A += J * (e.rB.x * b - e.rB.y * c + a.rB.x * g - a.rB.y * h);
              e.normalImpulse = C;
              a.normalImpulse = F;
              break;
            }
            F = C = 0;
            I = r;
            S = k;
            if (0 <= I && 0 <= S) {
              b = C - b;
              d = F - d;
              c = b * h;
              b *= g;
              h *= d;
              g *= d;
              u.x -= G * (c + h);
              u.y -= G * (b + g);
              x -= H * (e.rA.x * b - e.rA.y * c + a.rA.x * g - a.rA.y * h);
              w.x += B * (c + h);
              w.y += B * (b + g);
              A += J * (e.rB.x * b - e.rB.y * c + a.rB.x * g - a.rB.y * h);
              e.normalImpulse = C;
              a.normalImpulse = F;
              break;
            }
            break;
          }
        }
        n.m_angularVelocity = x;
        m.m_angularVelocity = A;
      }
    };
    A.prototype.FinalizeVelocityConstraints = function () {
      for (var a = 0; a < this.m_constraintCount; ++a) for (var e = this.m_constraints[a], b = e.manifold, r = 0; r < e.pointCount; ++r) {
        var c = b.m_points[r],
          k = e.points[r];
        c.m_normalImpulse = k.normalImpulse;
        c.m_tangentImpulse = k.tangentImpulse;
      }
    };
    A.prototype.SolvePositionConstraints = function (a) {
      void 0 === a && (a = 0);
      for (var e = 0, b = 0; b < this.m_constraintCount; b++) {
        var r = this.m_constraints[b],
          c = r.bodyA,
          f = r.bodyB,
          d = c.m_mass * c.m_invMass,
          h = c.m_mass * c.m_invI,
          g = f.m_mass * f.m_invMass,
          F = f.m_mass * f.m_invI;
        A.s_psm.Initialize(r);
        for (var p = A.s_psm.m_normal, n = 0; n < r.pointCount; n++) {
          var m = r.points[n],
            x = A.s_psm.m_points[n],
            u = A.s_psm.m_separations[n],
            w = x.x - c.m_sweep.c.x,
            G = x.y - c.m_sweep.c.y,
            H = x.x - f.m_sweep.c.x;
          x = x.y - f.m_sweep.c.y;
          e = e < u ? e : u;
          u = V.Clamp(a * (u + Q.b2_linearSlop), -Q.b2_maxLinearCorrection, 0);
          u *= -m.equalizedMass;
          m = u * p.x;
          u *= p.y;
          c.m_sweep.c.x -= d * m;
          c.m_sweep.c.y -= d * u;
          c.m_sweep.a -= h * (w * u - G * m);
          c.SynchronizeTransform();
          f.m_sweep.c.x += g * m;
          f.m_sweep.c.y += g * u;
          f.m_sweep.a += F * (H * u - x * m);
          f.SynchronizeTransform();
        }
      }
      return e > -1.5 * Q.b2_linearSlop;
    };
    l.postDefs.push(function () {
      l.Dynamics.Contacts.b2ContactSolver.s_worldManifold = new F();
      l.Dynamics.Contacts.b2ContactSolver.s_psm = new H();
    });
    l.inherit(x, l.Dynamics.Contacts.b2Contact);
    x.prototype.__super = l.Dynamics.Contacts.b2Contact.prototype;
    x.b2EdgeAndCircleContact = function () {
      l.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    x.Create = function () {
      return new x();
    };
    x.Destroy = function () {};
    x.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
    };
    x.prototype.Evaluate = function () {
      var e = this.m_fixtureA.GetBody(),
        r = this.m_fixtureB.GetBody();
      this.b2CollideEdgeAndCircle(this.m_manifold, this.m_fixtureA.GetShape() instanceof b ? this.m_fixtureA.GetShape() : null, e.m_xf, this.m_fixtureB.GetShape() instanceof a ? this.m_fixtureB.GetShape() : null, r.m_xf);
    };
    x.prototype.b2CollideEdgeAndCircle = function () {};
    l.inherit(S, l.Dynamics.Contacts.b2Contact);
    S.prototype.__super = l.Dynamics.Contacts.b2Contact.prototype;
    S.b2NullContact = function () {
      l.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    S.prototype.b2NullContact = function () {
      this.__super.b2Contact.call(this);
    };
    S.prototype.Evaluate = function () {};
    l.inherit(T, l.Dynamics.Contacts.b2Contact);
    T.prototype.__super = l.Dynamics.Contacts.b2Contact.prototype;
    T.b2PolyAndCircleContact = function () {
      l.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    T.Create = function () {
      return new T();
    };
    T.Destroy = function () {};
    T.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
      Q.b2Assert(a.GetType() == p.e_polygonShape);
      Q.b2Assert(e.GetType() == p.e_circleShape);
    };
    T.prototype.Evaluate = function () {
      var e = this.m_fixtureA.m_body,
        b = this.m_fixtureB.m_body;
      L.CollidePolygonAndCircle(this.m_manifold, this.m_fixtureA.GetShape() instanceof n ? this.m_fixtureA.GetShape() : null, e.m_xf, this.m_fixtureB.GetShape() instanceof a ? this.m_fixtureB.GetShape() : null, b.m_xf);
    };
    l.inherit(d, l.Dynamics.Contacts.b2Contact);
    d.prototype.__super = l.Dynamics.Contacts.b2Contact.prototype;
    d.b2PolyAndEdgeContact = function () {
      l.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    d.Create = function () {
      return new d();
    };
    d.Destroy = function () {};
    d.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
      Q.b2Assert(a.GetType() == p.e_polygonShape);
      Q.b2Assert(e.GetType() == p.e_edgeShape);
    };
    d.prototype.Evaluate = function () {
      var a = this.m_fixtureA.GetBody(),
        e = this.m_fixtureB.GetBody();
      this.b2CollidePolyAndEdge(this.m_manifold, this.m_fixtureA.GetShape() instanceof n ? this.m_fixtureA.GetShape() : null, a.m_xf, this.m_fixtureB.GetShape() instanceof b ? this.m_fixtureB.GetShape() : null, e.m_xf);
    };
    d.prototype.b2CollidePolyAndEdge = function () {};
    l.inherit(P, l.Dynamics.Contacts.b2Contact);
    P.prototype.__super = l.Dynamics.Contacts.b2Contact.prototype;
    P.b2PolygonContact = function () {
      l.Dynamics.Contacts.b2Contact.b2Contact.apply(this, arguments);
    };
    P.Create = function () {
      return new P();
    };
    P.Destroy = function () {};
    P.prototype.Reset = function (a, e) {
      this.__super.Reset.call(this, a, e);
    };
    P.prototype.Evaluate = function () {
      var a = this.m_fixtureA.GetBody(),
        e = this.m_fixtureB.GetBody();
      L.CollidePolygons(this.m_manifold, this.m_fixtureA.GetShape() instanceof n ? this.m_fixtureA.GetShape() : null, a.m_xf, this.m_fixtureB.GetShape() instanceof n ? this.m_fixtureB.GetShape() : null, e.m_xf);
    };
    H.b2PositionSolverManifold = function () {};
    H.prototype.b2PositionSolverManifold = function () {
      this.m_normal = new I();
      this.m_separations = new M(Q.b2_maxManifoldPoints);
      this.m_points = new D(Q.b2_maxManifoldPoints);
      for (var a = 0; a < Q.b2_maxManifoldPoints; a++) this.m_points[a] = new I();
    };
    H.prototype.Initialize = function (a) {
      Q.b2Assert(0 < a.pointCount);
      switch (a.type) {
        case R.e_circles:
          var e = a.bodyA.m_xf.R;
          var b = a.localPoint;
          var r = a.bodyA.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y);
          var c = a.bodyA.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y);
          e = a.bodyB.m_xf.R;
          b = a.points[0].localPoint;
          var f = a.bodyB.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y);
          e = a.bodyB.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y);
          b = f - r;
          var d = e - c;
          var h = b * b + d * d;
          h > Number.MIN_VALUE * Number.MIN_VALUE ? (h = Math.sqrt(h), this.m_normal.x = b / h, this.m_normal.y = d / h) : (this.m_normal.x = 1, this.m_normal.y = 0);
          this.m_points[0].x = .5 * (r + f);
          this.m_points[0].y = .5 * (c + e);
          this.m_separations[0] = b * this.m_normal.x + d * this.m_normal.y - a.radius;
          break;
        case R.e_faceA:
          e = a.bodyA.m_xf.R;
          b = a.localPlaneNormal;
          this.m_normal.x = e.col1.x * b.x + e.col2.x * b.y;
          this.m_normal.y = e.col1.y * b.x + e.col2.y * b.y;
          e = a.bodyA.m_xf.R;
          b = a.localPoint;
          f = a.bodyA.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y);
          d = a.bodyA.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y);
          e = a.bodyB.m_xf.R;
          for (r = 0; r < a.pointCount; ++r) b = a.points[r].localPoint, c = a.bodyB.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y), b = a.bodyB.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y), this.m_separations[r] = (c - f) * this.m_normal.x + (b - d) * this.m_normal.y - a.radius, this.m_points[r].x = c, this.m_points[r].y = b;
          break;
        case R.e_faceB:
          e = a.bodyB.m_xf.R;
          b = a.localPlaneNormal;
          this.m_normal.x = e.col1.x * b.x + e.col2.x * b.y;
          this.m_normal.y = e.col1.y * b.x + e.col2.y * b.y;
          e = a.bodyB.m_xf.R;
          b = a.localPoint;
          f = a.bodyB.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y);
          d = a.bodyB.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y);
          e = a.bodyA.m_xf.R;
          for (r = 0; r < a.pointCount; ++r) b = a.points[r].localPoint, c = a.bodyA.m_xf.position.x + (e.col1.x * b.x + e.col2.x * b.y), b = a.bodyA.m_xf.position.y + (e.col1.y * b.x + e.col2.y * b.y), this.m_separations[r] = (c - f) * this.m_normal.x + (b - d) * this.m_normal.y - a.radius, this.m_points[r].Set(c, b);
          this.m_normal.x *= -1;
          this.m_normal.y *= -1;
      }
    };
    l.postDefs.push(function () {
      l.Dynamics.Contacts.b2PositionSolverManifold.circlePointA = new I();
      l.Dynamics.Contacts.b2PositionSolverManifold.circlePointB = new I();
    });
  })();
  (function () {
    var a = l.Common.Math.b2Mat22,
      b = l.Common.Math.b2Math,
      n = l.Common.Math.b2Vec2,
      p = l.Common.b2Color,
      h = l.Dynamics.Controllers.b2BuoyancyController,
      g = l.Dynamics.Controllers.b2ConstantAccelController,
      u = l.Dynamics.Controllers.b2ConstantForceController,
      m = l.Dynamics.Controllers.b2Controller,
      w = l.Dynamics.Controllers.b2ControllerEdge,
      O = l.Dynamics.Controllers.b2GravityController,
      K = l.Dynamics.Controllers.b2TensorDampingController;
    l.inherit(h, l.Dynamics.Controllers.b2Controller);
    h.prototype.__super = l.Dynamics.Controllers.b2Controller.prototype;
    h.b2BuoyancyController = function () {
      l.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.normal = new n(0, -1);
      this.density = this.offset = 0;
      this.velocity = new n(0, 0);
      this.linearDrag = 2;
      this.angularDrag = 1;
      this.useDensity = !1;
      this.useWorldGravity = !0;
      this.gravity = null;
    };
    h.prototype.Step = function () {
      if (this.m_bodyList) {
        this.useWorldGravity && (this.gravity = this.GetWorld().GetGravity().Copy());
        for (var a = this.m_bodyList; a; a = a.nextBody) {
          var b = a.body;
          if (0 != b.IsAwake()) {
            for (var h = new n(), g = new n(), p = 0, d = 0, m = b.GetFixtureList(); m; m = m.GetNext()) {
              var u = new n(),
                w = m.GetShape().ComputeSubmergedArea(this.normal, this.offset, b.GetTransform(), u);
              p += w;
              h.x += w * u.x;
              h.y += w * u.y;
              d += 1 * w;
              g.x += w * u.x;
              g.y += w * u.y;
            }
            h.x /= p;
            h.y /= p;
            g.x /= d;
            g.y /= d;
            p < Number.MIN_VALUE || (d = this.gravity.GetNegative(), d.Multiply(this.density * p), b.ApplyForce(d, g), g = b.GetLinearVelocityFromWorldPoint(h), g.Subtract(this.velocity), g.Multiply(-this.linearDrag * p), b.ApplyForce(g, h), b.ApplyTorque(-b.GetInertia() / b.GetMass() * p * b.GetAngularVelocity() * this.angularDrag));
          }
        }
      }
    };
    h.prototype.Draw = function (a) {
      var b = new n(),
        h = new n();
      b.x = this.normal.x * this.offset + 1E3 * this.normal.y;
      b.y = this.normal.y * this.offset - 1E3 * this.normal.x;
      h.x = this.normal.x * this.offset - 1E3 * this.normal.y;
      h.y = this.normal.y * this.offset + 1E3 * this.normal.x;
      var g = new p(0, 0, 1);
      a.DrawSegment(b, h, g);
    };
    l.inherit(g, l.Dynamics.Controllers.b2Controller);
    g.prototype.__super = l.Dynamics.Controllers.b2Controller.prototype;
    g.b2ConstantAccelController = function () {
      l.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.A = new n(0, 0);
    };
    g.prototype.Step = function (a) {
      a = new n(this.A.x * a.dt, this.A.y * a.dt);
      for (var b = this.m_bodyList; b; b = b.nextBody) {
        var h = b.body;
        h.IsAwake() && h.SetLinearVelocity(new n(h.GetLinearVelocity().x + a.x, h.GetLinearVelocity().y + a.y));
      }
    };
    l.inherit(u, l.Dynamics.Controllers.b2Controller);
    u.prototype.__super = l.Dynamics.Controllers.b2Controller.prototype;
    u.b2ConstantForceController = function () {
      l.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.F = new n(0, 0);
    };
    u.prototype.Step = function () {
      for (var a = this.m_bodyList; a; a = a.nextBody) {
        var b = a.body;
        b.IsAwake() && b.ApplyForce(this.F, b.GetWorldCenter());
      }
    };
    m.b2Controller = function () {};
    m.prototype.Step = function () {};
    m.prototype.Draw = function () {};
    m.prototype.AddBody = function (a) {
      var b = new w();
      b.controller = this;
      b.body = a;
      b.nextBody = this.m_bodyList;
      b.prevBody = null;
      this.m_bodyList = b;
      b.nextBody && (b.nextBody.prevBody = b);
      this.m_bodyCount++;
      b.nextController = a.m_controllerList;
      b.prevController = null;
      a.m_controllerList = b;
      b.nextController && (b.nextController.prevController = b);
      a.m_controllerCount++;
    };
    m.prototype.RemoveBody = function (a) {
      for (var b = a.m_controllerList; b && b.controller != this;) b = b.nextController;
      b.prevBody && (b.prevBody.nextBody = b.nextBody);
      b.nextBody && (b.nextBody.prevBody = b.prevBody);
      b.nextController && (b.nextController.prevController = b.prevController);
      b.prevController && (b.prevController.nextController = b.nextController);
      this.m_bodyList == b && (this.m_bodyList = b.nextBody);
      a.m_controllerList == b && (a.m_controllerList = b.nextController);
      a.m_controllerCount--;
      this.m_bodyCount--;
    };
    m.prototype.Clear = function () {
      for (; this.m_bodyList;) this.RemoveBody(this.m_bodyList.body);
    };
    m.prototype.GetNext = function () {
      return this.m_next;
    };
    m.prototype.GetWorld = function () {
      return this.m_world;
    };
    m.prototype.GetBodyList = function () {
      return this.m_bodyList;
    };
    w.b2ControllerEdge = function () {};
    l.inherit(O, l.Dynamics.Controllers.b2Controller);
    O.prototype.__super = l.Dynamics.Controllers.b2Controller.prototype;
    O.b2GravityController = function () {
      l.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.G = 1;
      this.invSqr = !0;
    };
    O.prototype.Step = function () {
      var a, b;
      if (this.invSqr) for (a = this.m_bodyList; a; a = a.nextBody) {
        var h = a.body;
        var g = h.GetWorldCenter();
        var p = h.GetMass();
        for (b = this.m_bodyList; b != a; b = b.nextBody) {
          var d = b.body;
          var m = d.GetWorldCenter();
          var u = m.x - g.x;
          var w = m.y - g.y;
          var C = u * u + w * w;
          C < Number.MIN_VALUE || (u = new n(u, w), u.Multiply(this.G / C / Math.sqrt(C) * p * d.GetMass()), h.IsAwake() && h.ApplyForce(u, g), u.Multiply(-1), d.IsAwake() && d.ApplyForce(u, m));
        }
      } else for (a = this.m_bodyList; a; a = a.nextBody) for (h = a.body, g = h.GetWorldCenter(), p = h.GetMass(), b = this.m_bodyList; b != a; b = b.nextBody) d = b.body, m = d.GetWorldCenter(), u = m.x - g.x, w = m.y - g.y, C = u * u + w * w, C < Number.MIN_VALUE || (u = new n(u, w), u.Multiply(this.G / C * p * d.GetMass()), h.IsAwake() && h.ApplyForce(u, g), u.Multiply(-1), d.IsAwake() && d.ApplyForce(u, m));
    };
    l.inherit(K, l.Dynamics.Controllers.b2Controller);
    K.prototype.__super = l.Dynamics.Controllers.b2Controller.prototype;
    K.b2TensorDampingController = function () {
      l.Dynamics.Controllers.b2Controller.b2Controller.apply(this, arguments);
      this.T = new a();
      this.maxTimestep = 0;
    };
    K.prototype.SetAxisAligned = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.T.col1.x = -a;
      this.T.col1.y = 0;
      this.T.col2.x = 0;
      this.T.col2.y = -b;
      this.maxTimestep = 0 < a || 0 < b ? 1 / Math.max(a, b) : 0;
    };
    K.prototype.Step = function (a) {
      a = a.dt;
      if (!(a <= Number.MIN_VALUE)) {
        a > this.maxTimestep && 0 < this.maxTimestep && (a = this.maxTimestep);
        for (var h = this.m_bodyList; h; h = h.nextBody) {
          var g = h.body;
          if (g.IsAwake()) {
            var p = g.GetWorldVector(b.MulMV(this.T, g.GetLocalVector(g.GetLinearVelocity())));
            g.SetLinearVelocity(new n(g.GetLinearVelocity().x + p.x * a, g.GetLinearVelocity().y + p.y * a));
          }
        }
      }
    };
  })();
  (function () {
    var a = l.Common.b2Settings,
      b = l.Common.Math.b2Mat22,
      n = l.Common.Math.b2Mat33,
      p = l.Common.Math.b2Math,
      h = l.Common.Math.b2Vec2,
      g = l.Common.Math.b2Vec3,
      u = l.Dynamics.Joints.b2DistanceJoint,
      m = l.Dynamics.Joints.b2DistanceJointDef,
      w = l.Dynamics.Joints.b2FrictionJoint,
      O = l.Dynamics.Joints.b2FrictionJointDef,
      K = l.Dynamics.Joints.b2GearJoint,
      G = l.Dynamics.Joints.b2GearJointDef,
      A = l.Dynamics.Joints.b2Jacobian,
      x = l.Dynamics.Joints.b2Joint,
      S = l.Dynamics.Joints.b2JointDef,
      T = l.Dynamics.Joints.b2JointEdge,
      d = l.Dynamics.Joints.b2LineJoint,
      P = l.Dynamics.Joints.b2LineJointDef,
      H = l.Dynamics.Joints.b2MouseJoint,
      J = l.Dynamics.Joints.b2MouseJointDef,
      C = l.Dynamics.Joints.b2PrismaticJoint,
      Q = l.Dynamics.Joints.b2PrismaticJointDef,
      B = l.Dynamics.Joints.b2PulleyJoint,
      V = l.Dynamics.Joints.b2PulleyJointDef,
      I = l.Dynamics.Joints.b2RevoluteJoint,
      L = l.Dynamics.Joints.b2RevoluteJointDef,
      W = l.Dynamics.Joints.b2WeldJoint,
      R = l.Dynamics.Joints.b2WeldJointDef;
    l.inherit(u, l.Dynamics.Joints.b2Joint);
    u.prototype.__super = l.Dynamics.Joints.b2Joint.prototype;
    u.b2DistanceJoint = function () {
      l.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchor1 = new h();
      this.m_localAnchor2 = new h();
      this.m_u = new h();
    };
    u.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    u.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    u.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new h(a * this.m_impulse * this.m_u.x, a * this.m_impulse * this.m_u.y);
    };
    u.prototype.GetReactionTorque = function () {
      return 0;
    };
    u.prototype.GetLength = function () {
      return this.m_length;
    };
    u.prototype.SetLength = function (a) {
      void 0 === a && (a = 0);
      this.m_length = a;
    };
    u.prototype.GetFrequency = function () {
      return this.m_frequencyHz;
    };
    u.prototype.SetFrequency = function (a) {
      void 0 === a && (a = 0);
      this.m_frequencyHz = a;
    };
    u.prototype.GetDampingRatio = function () {
      return this.m_dampingRatio;
    };
    u.prototype.SetDampingRatio = function (a) {
      void 0 === a && (a = 0);
      this.m_dampingRatio = a;
    };
    u.prototype.b2DistanceJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_length = a.length;
      this.m_frequencyHz = a.frequencyHz;
      this.m_dampingRatio = a.dampingRatio;
      this.m_bias = this.m_gamma = this.m_impulse = 0;
    };
    u.prototype.InitVelocityConstraints = function (e) {
      var b = this.m_bodyA,
        d = this.m_bodyB;
      var f = b.m_xf.R;
      var h = this.m_localAnchor1.x - b.m_sweep.localCenter.x,
        g = this.m_localAnchor1.y - b.m_sweep.localCenter.y;
      var p = f.col1.x * h + f.col2.x * g;
      g = f.col1.y * h + f.col2.y * g;
      h = p;
      f = d.m_xf.R;
      var c = this.m_localAnchor2.x - d.m_sweep.localCenter.x,
        k = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
      p = f.col1.x * c + f.col2.x * k;
      k = f.col1.y * c + f.col2.y * k;
      c = p;
      this.m_u.x = d.m_sweep.c.x + c - b.m_sweep.c.x - h;
      this.m_u.y = d.m_sweep.c.y + k - b.m_sweep.c.y - g;
      p = Math.sqrt(this.m_u.x * this.m_u.x + this.m_u.y * this.m_u.y);
      p > a.b2_linearSlop ? this.m_u.Multiply(1 / p) : this.m_u.SetZero();
      f = h * this.m_u.y - g * this.m_u.x;
      var v = c * this.m_u.y - k * this.m_u.x;
      f = b.m_invMass + b.m_invI * f * f + d.m_invMass + d.m_invI * v * v;
      this.m_mass = 0 != f ? 1 / f : 0;
      if (0 < this.m_frequencyHz) {
        p -= this.m_length;
        v = 2 * Math.PI * this.m_frequencyHz;
        var q = this.m_mass * v * v;
        this.m_gamma = e.dt * (2 * this.m_mass * this.m_dampingRatio * v + e.dt * q);
        this.m_gamma = 0 != this.m_gamma ? 1 / this.m_gamma : 0;
        this.m_bias = p * e.dt * q * this.m_gamma;
        this.m_mass = f + this.m_gamma;
        this.m_mass = 0 != this.m_mass ? 1 / this.m_mass : 0;
      }
      e.warmStarting ? (this.m_impulse *= e.dtRatio, e = this.m_impulse * this.m_u.x, f = this.m_impulse * this.m_u.y, b.m_linearVelocity.x -= b.m_invMass * e, b.m_linearVelocity.y -= b.m_invMass * f, b.m_angularVelocity -= b.m_invI * (h * f - g * e), d.m_linearVelocity.x += d.m_invMass * e, d.m_linearVelocity.y += d.m_invMass * f, d.m_angularVelocity += d.m_invI * (c * f - k * e)) : this.m_impulse = 0;
    };
    u.prototype.SolveVelocityConstraints = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB;
      var d = a.m_xf.R;
      var f = this.m_localAnchor1.x - a.m_sweep.localCenter.x,
        h = this.m_localAnchor1.y - a.m_sweep.localCenter.y,
        g = d.col1.x * f + d.col2.x * h;
      h = d.col1.y * f + d.col2.y * h;
      f = g;
      d = b.m_xf.R;
      var p = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      g = d.col1.x * p + d.col2.x * c;
      c = d.col1.y * p + d.col2.y * c;
      p = g;
      g = -this.m_mass * (this.m_u.x * (b.m_linearVelocity.x + -b.m_angularVelocity * c - (a.m_linearVelocity.x + -a.m_angularVelocity * h)) + this.m_u.y * (b.m_linearVelocity.y + b.m_angularVelocity * p - (a.m_linearVelocity.y + a.m_angularVelocity * f)) + this.m_bias + this.m_gamma * this.m_impulse);
      this.m_impulse += g;
      d = g * this.m_u.x;
      g *= this.m_u.y;
      a.m_linearVelocity.x -= a.m_invMass * d;
      a.m_linearVelocity.y -= a.m_invMass * g;
      a.m_angularVelocity -= a.m_invI * (f * g - h * d);
      b.m_linearVelocity.x += b.m_invMass * d;
      b.m_linearVelocity.y += b.m_invMass * g;
      b.m_angularVelocity += b.m_invI * (p * g - c * d);
    };
    u.prototype.SolvePositionConstraints = function () {
      if (0 < this.m_frequencyHz) return !0;
      var e = this.m_bodyA,
        b = this.m_bodyB;
      var d = e.m_xf.R;
      var f = this.m_localAnchor1.x - e.m_sweep.localCenter.x,
        h = this.m_localAnchor1.y - e.m_sweep.localCenter.y,
        g = d.col1.x * f + d.col2.x * h;
      h = d.col1.y * f + d.col2.y * h;
      f = g;
      d = b.m_xf.R;
      var m = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      g = d.col1.x * m + d.col2.x * c;
      c = d.col1.y * m + d.col2.y * c;
      m = g;
      g = b.m_sweep.c.x + m - e.m_sweep.c.x - f;
      var k = b.m_sweep.c.y + c - e.m_sweep.c.y - h;
      d = Math.sqrt(g * g + k * k);
      g /= d;
      k /= d;
      d -= this.m_length;
      d = p.Clamp(d, -a.b2_maxLinearCorrection, a.b2_maxLinearCorrection);
      var v = -this.m_mass * d;
      this.m_u.Set(g, k);
      g = v * this.m_u.x;
      k = v * this.m_u.y;
      e.m_sweep.c.x -= e.m_invMass * g;
      e.m_sweep.c.y -= e.m_invMass * k;
      e.m_sweep.a -= e.m_invI * (f * k - h * g);
      b.m_sweep.c.x += b.m_invMass * g;
      b.m_sweep.c.y += b.m_invMass * k;
      b.m_sweep.a += b.m_invI * (m * k - c * g);
      e.SynchronizeTransform();
      b.SynchronizeTransform();
      return p.Abs(d) < a.b2_linearSlop;
    };
    l.inherit(m, l.Dynamics.Joints.b2JointDef);
    m.prototype.__super = l.Dynamics.Joints.b2JointDef.prototype;
    m.b2DistanceJointDef = function () {
      l.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new h();
      this.localAnchorB = new h();
    };
    m.prototype.b2DistanceJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_distanceJoint;
      this.length = 1;
      this.dampingRatio = this.frequencyHz = 0;
    };
    m.prototype.Initialize = function (a, b, d, f) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
      this.localAnchorB.SetV(this.bodyB.GetLocalPoint(f));
      a = f.x - d.x;
      d = f.y - d.y;
      this.length = Math.sqrt(a * a + d * d);
      this.dampingRatio = this.frequencyHz = 0;
    };
    l.inherit(w, l.Dynamics.Joints.b2Joint);
    w.prototype.__super = l.Dynamics.Joints.b2Joint.prototype;
    w.b2FrictionJoint = function () {
      l.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchorA = new h();
      this.m_localAnchorB = new h();
      this.m_linearMass = new b();
      this.m_linearImpulse = new h();
    };
    w.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchorA);
    };
    w.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchorB);
    };
    w.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new h(a * this.m_linearImpulse.x, a * this.m_linearImpulse.y);
    };
    w.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_angularImpulse;
    };
    w.prototype.SetMaxForce = function (a) {
      void 0 === a && (a = 0);
      this.m_maxForce = a;
    };
    w.prototype.GetMaxForce = function () {
      return this.m_maxForce;
    };
    w.prototype.SetMaxTorque = function (a) {
      void 0 === a && (a = 0);
      this.m_maxTorque = a;
    };
    w.prototype.GetMaxTorque = function () {
      return this.m_maxTorque;
    };
    w.prototype.b2FrictionJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchorA.SetV(a.localAnchorA);
      this.m_localAnchorB.SetV(a.localAnchorB);
      this.m_linearMass.SetZero();
      this.m_angularMass = 0;
      this.m_linearImpulse.SetZero();
      this.m_angularImpulse = 0;
      this.m_maxForce = a.maxForce;
      this.m_maxTorque = a.maxTorque;
    };
    w.prototype.InitVelocityConstraints = function (a) {
      var e = this.m_bodyA,
        d = this.m_bodyB;
      var f = e.m_xf.R;
      var h = this.m_localAnchorA.x - e.m_sweep.localCenter.x,
        g = this.m_localAnchorA.y - e.m_sweep.localCenter.y;
      var p = f.col1.x * h + f.col2.x * g;
      g = f.col1.y * h + f.col2.y * g;
      h = p;
      f = d.m_xf.R;
      var c = this.m_localAnchorB.x - d.m_sweep.localCenter.x,
        k = this.m_localAnchorB.y - d.m_sweep.localCenter.y;
      p = f.col1.x * c + f.col2.x * k;
      k = f.col1.y * c + f.col2.y * k;
      c = p;
      f = e.m_invMass;
      p = d.m_invMass;
      var m = e.m_invI,
        q = d.m_invI,
        n = new b();
      n.col1.x = f + p;
      n.col2.x = 0;
      n.col1.y = 0;
      n.col2.y = f + p;
      n.col1.x += m * g * g;
      n.col2.x += -m * h * g;
      n.col1.y += -m * h * g;
      n.col2.y += m * h * h;
      n.col1.x += q * k * k;
      n.col2.x += -q * c * k;
      n.col1.y += -q * c * k;
      n.col2.y += q * c * c;
      n.GetInverse(this.m_linearMass);
      this.m_angularMass = m + q;
      0 < this.m_angularMass && (this.m_angularMass = 1 / this.m_angularMass);
      a.warmStarting ? (this.m_linearImpulse.x *= a.dtRatio, this.m_linearImpulse.y *= a.dtRatio, this.m_angularImpulse *= a.dtRatio, a = this.m_linearImpulse, e.m_linearVelocity.x -= f * a.x, e.m_linearVelocity.y -= f * a.y, e.m_angularVelocity -= m * (h * a.y - g * a.x + this.m_angularImpulse), d.m_linearVelocity.x += p * a.x, d.m_linearVelocity.y += p * a.y, d.m_angularVelocity += q * (c * a.y - k * a.x + this.m_angularImpulse)) : (this.m_linearImpulse.SetZero(), this.m_angularImpulse = 0);
    };
    w.prototype.SolveVelocityConstraints = function (a) {
      var e = this.m_bodyA,
        b = this.m_bodyB,
        f = e.m_linearVelocity,
        d = e.m_angularVelocity,
        g = b.m_linearVelocity,
        n = b.m_angularVelocity,
        c = e.m_invMass,
        k = b.m_invMass,
        m = e.m_invI,
        q = b.m_invI;
      var t = e.m_xf.R;
      var u = this.m_localAnchorA.x - e.m_sweep.localCenter.x,
        w = this.m_localAnchorA.y - e.m_sweep.localCenter.y;
      var x = t.col1.x * u + t.col2.x * w;
      w = t.col1.y * u + t.col2.y * w;
      u = x;
      t = b.m_xf.R;
      var A = this.m_localAnchorB.x - b.m_sweep.localCenter.x,
        B = this.m_localAnchorB.y - b.m_sweep.localCenter.y;
      x = t.col1.x * A + t.col2.x * B;
      B = t.col1.y * A + t.col2.y * B;
      A = x;
      x = -this.m_angularMass * (n - d);
      var C = this.m_angularImpulse;
      t = a.dt * this.m_maxTorque;
      this.m_angularImpulse = p.Clamp(this.m_angularImpulse + x, -t, t);
      x = this.m_angularImpulse - C;
      d -= m * x;
      n += q * x;
      t = p.MulMV(this.m_linearMass, new h(-(g.x - n * B - f.x + d * w), -(g.y + n * A - f.y - d * u)));
      x = this.m_linearImpulse.Copy();
      this.m_linearImpulse.Add(t);
      t = a.dt * this.m_maxForce;
      this.m_linearImpulse.LengthSquared() > t * t && (this.m_linearImpulse.Normalize(), this.m_linearImpulse.Multiply(t));
      t = p.SubtractVV(this.m_linearImpulse, x);
      f.x -= c * t.x;
      f.y -= c * t.y;
      d -= m * (u * t.y - w * t.x);
      g.x += k * t.x;
      g.y += k * t.y;
      n += q * (A * t.y - B * t.x);
      e.m_angularVelocity = d;
      b.m_angularVelocity = n;
    };
    w.prototype.SolvePositionConstraints = function () {
      return !0;
    };
    l.inherit(O, l.Dynamics.Joints.b2JointDef);
    O.prototype.__super = l.Dynamics.Joints.b2JointDef.prototype;
    O.b2FrictionJointDef = function () {
      l.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new h();
      this.localAnchorB = new h();
    };
    O.prototype.b2FrictionJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_frictionJoint;
      this.maxTorque = this.maxForce = 0;
    };
    O.prototype.Initialize = function (a, b, d) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
      this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
    };
    l.inherit(K, l.Dynamics.Joints.b2Joint);
    K.prototype.__super = l.Dynamics.Joints.b2Joint.prototype;
    K.b2GearJoint = function () {
      l.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_groundAnchor1 = new h();
      this.m_groundAnchor2 = new h();
      this.m_localAnchor1 = new h();
      this.m_localAnchor2 = new h();
      this.m_J = new A();
    };
    K.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    K.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    K.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new h(a * this.m_impulse * this.m_J.linearB.x, a * this.m_impulse * this.m_J.linearB.y);
    };
    K.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      var e = this.m_bodyB.m_xf.R,
        b = this.m_localAnchor1.x - this.m_bodyB.m_sweep.localCenter.x,
        f = this.m_localAnchor1.y - this.m_bodyB.m_sweep.localCenter.y,
        d = e.col1.x * b + e.col2.x * f;
      f = e.col1.y * b + e.col2.y * f;
      return a * (this.m_impulse * this.m_J.angularB - d * this.m_impulse * this.m_J.linearB.y + f * this.m_impulse * this.m_J.linearB.x);
    };
    K.prototype.GetRatio = function () {
      return this.m_ratio;
    };
    K.prototype.SetRatio = function (a) {
      void 0 === a && (a = 0);
      this.m_ratio = a;
    };
    K.prototype.b2GearJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      var e = parseInt(a.joint1.m_type),
        b = parseInt(a.joint2.m_type);
      this.m_prismatic2 = this.m_revolute2 = this.m_prismatic1 = this.m_revolute1 = null;
      this.m_ground1 = a.joint1.GetBodyA();
      this.m_bodyA = a.joint1.GetBodyB();
      e == x.e_revoluteJoint ? (this.m_revolute1 = a.joint1 instanceof I ? a.joint1 : null, this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1), this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2), e = this.m_revolute1.GetJointAngle()) : (this.m_prismatic1 = a.joint1 instanceof C ? a.joint1 : null, this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1), this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2), e = this.m_prismatic1.GetJointTranslation());
      this.m_ground2 = a.joint2.GetBodyA();
      this.m_bodyB = a.joint2.GetBodyB();
      b == x.e_revoluteJoint ? (this.m_revolute2 = a.joint2 instanceof I ? a.joint2 : null, this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1), this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2), b = this.m_revolute2.GetJointAngle()) : (this.m_prismatic2 = a.joint2 instanceof C ? a.joint2 : null, this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1), this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2), b = this.m_prismatic2.GetJointTranslation());
      this.m_ratio = a.ratio;
      this.m_constant = e + this.m_ratio * b;
      this.m_impulse = 0;
    };
    K.prototype.InitVelocityConstraints = function (a) {
      var e = this.m_ground1,
        b = this.m_ground2,
        f = this.m_bodyA,
        d = this.m_bodyB,
        h = 0;
      this.m_J.SetZero();
      if (this.m_revolute1) this.m_J.angularA = -1, h += f.m_invI;else {
        var g = e.m_xf.R;
        var c = this.m_prismatic1.m_localXAxis1;
        e = g.col1.x * c.x + g.col2.x * c.y;
        c = g.col1.y * c.x + g.col2.y * c.y;
        g = f.m_xf.R;
        var k = this.m_localAnchor1.x - f.m_sweep.localCenter.x;
        var p = this.m_localAnchor1.y - f.m_sweep.localCenter.y;
        var q = g.col1.x * k + g.col2.x * p;
        p = g.col1.y * k + g.col2.y * p;
        g = q * c - p * e;
        this.m_J.linearA.Set(-e, -c);
        this.m_J.angularA = -g;
        h += f.m_invMass + f.m_invI * g * g;
      }
      this.m_revolute2 ? (this.m_J.angularB = -this.m_ratio, h += this.m_ratio * this.m_ratio * d.m_invI) : (g = b.m_xf.R, c = this.m_prismatic2.m_localXAxis1, e = g.col1.x * c.x + g.col2.x * c.y, c = g.col1.y * c.x + g.col2.y * c.y, g = d.m_xf.R, k = this.m_localAnchor2.x - d.m_sweep.localCenter.x, p = this.m_localAnchor2.y - d.m_sweep.localCenter.y, q = g.col1.x * k + g.col2.x * p, p = g.col1.y * k + g.col2.y * p, g = q * c - p * e, this.m_J.linearB.Set(-this.m_ratio * e, -this.m_ratio * c), this.m_J.angularB = -this.m_ratio * g, h += this.m_ratio * this.m_ratio * (d.m_invMass + d.m_invI * g * g));
      this.m_mass = 0 < h ? 1 / h : 0;
      a.warmStarting ? (f.m_linearVelocity.x += f.m_invMass * this.m_impulse * this.m_J.linearA.x, f.m_linearVelocity.y += f.m_invMass * this.m_impulse * this.m_J.linearA.y, f.m_angularVelocity += f.m_invI * this.m_impulse * this.m_J.angularA, d.m_linearVelocity.x += d.m_invMass * this.m_impulse * this.m_J.linearB.x, d.m_linearVelocity.y += d.m_invMass * this.m_impulse * this.m_J.linearB.y, d.m_angularVelocity += d.m_invI * this.m_impulse * this.m_J.angularB) : this.m_impulse = 0;
    };
    K.prototype.SolveVelocityConstraints = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB,
        d = this.m_J.Compute(a.m_linearVelocity, a.m_angularVelocity, b.m_linearVelocity, b.m_angularVelocity);
      d *= -this.m_mass;
      this.m_impulse += d;
      a.m_linearVelocity.x += a.m_invMass * d * this.m_J.linearA.x;
      a.m_linearVelocity.y += a.m_invMass * d * this.m_J.linearA.y;
      a.m_angularVelocity += a.m_invI * d * this.m_J.angularA;
      b.m_linearVelocity.x += b.m_invMass * d * this.m_J.linearB.x;
      b.m_linearVelocity.y += b.m_invMass * d * this.m_J.linearB.y;
      b.m_angularVelocity += b.m_invI * d * this.m_J.angularB;
    };
    K.prototype.SolvePositionConstraints = function () {
      var e = this.m_bodyA,
        b = this.m_bodyB;
      var d = this.m_revolute1 ? this.m_revolute1.GetJointAngle() : this.m_prismatic1.GetJointTranslation();
      var f = this.m_revolute2 ? this.m_revolute2.GetJointAngle() : this.m_prismatic2.GetJointTranslation();
      d = -this.m_mass * (this.m_constant - (d + this.m_ratio * f));
      e.m_sweep.c.x += e.m_invMass * d * this.m_J.linearA.x;
      e.m_sweep.c.y += e.m_invMass * d * this.m_J.linearA.y;
      e.m_sweep.a += e.m_invI * d * this.m_J.angularA;
      b.m_sweep.c.x += b.m_invMass * d * this.m_J.linearB.x;
      b.m_sweep.c.y += b.m_invMass * d * this.m_J.linearB.y;
      b.m_sweep.a += b.m_invI * d * this.m_J.angularB;
      e.SynchronizeTransform();
      b.SynchronizeTransform();
      return 0 < a.b2_linearSlop;
    };
    l.inherit(G, l.Dynamics.Joints.b2JointDef);
    G.prototype.__super = l.Dynamics.Joints.b2JointDef.prototype;
    G.b2GearJointDef = function () {
      l.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
    };
    G.prototype.b2GearJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_gearJoint;
      this.joint2 = this.joint1 = null;
      this.ratio = 1;
    };
    A.b2Jacobian = function () {
      this.linearA = new h();
      this.linearB = new h();
    };
    A.prototype.SetZero = function () {
      this.linearA.SetZero();
      this.angularA = 0;
      this.linearB.SetZero();
      this.angularB = 0;
    };
    A.prototype.Set = function (a, b, d, f) {
      void 0 === b && (b = 0);
      void 0 === f && (f = 0);
      this.linearA.SetV(a);
      this.angularA = b;
      this.linearB.SetV(d);
      this.angularB = f;
    };
    A.prototype.Compute = function (a, b, d, f) {
      void 0 === b && (b = 0);
      void 0 === f && (f = 0);
      return this.linearA.x * a.x + this.linearA.y * a.y + this.angularA * b + (this.linearB.x * d.x + this.linearB.y * d.y) + this.angularB * f;
    };
    x.b2Joint = function () {
      this.m_edgeA = new T();
      this.m_edgeB = new T();
      this.m_localCenterA = new h();
      this.m_localCenterB = new h();
    };
    x.prototype.GetType = function () {
      return this.m_type;
    };
    x.prototype.GetAnchorA = function () {
      return null;
    };
    x.prototype.GetAnchorB = function () {
      return null;
    };
    x.prototype.GetReactionForce = function () {
      return null;
    };
    x.prototype.GetReactionTorque = function () {
      return 0;
    };
    x.prototype.GetBodyA = function () {
      return this.m_bodyA;
    };
    x.prototype.GetBodyB = function () {
      return this.m_bodyB;
    };
    x.prototype.GetNext = function () {
      return this.m_next;
    };
    x.prototype.GetUserData = function () {
      return this.m_userData;
    };
    x.prototype.SetUserData = function (a) {
      this.m_userData = a;
    };
    x.prototype.IsActive = function () {
      return this.m_bodyA.IsActive() && this.m_bodyB.IsActive();
    };
    x.Create = function (a) {
      var e = null;
      switch (a.type) {
        case x.e_distanceJoint:
          e = new u(a instanceof m ? a : null);
          break;
        case x.e_mouseJoint:
          e = new H(a instanceof J ? a : null);
          break;
        case x.e_prismaticJoint:
          e = new C(a instanceof Q ? a : null);
          break;
        case x.e_revoluteJoint:
          e = new I(a instanceof L ? a : null);
          break;
        case x.e_pulleyJoint:
          e = new B(a instanceof V ? a : null);
          break;
        case x.e_gearJoint:
          e = new K(a instanceof G ? a : null);
          break;
        case x.e_lineJoint:
          e = new d(a instanceof P ? a : null);
          break;
        case x.e_weldJoint:
          e = new W(a instanceof R ? a : null);
          break;
        case x.e_frictionJoint:
          e = new w(a instanceof O ? a : null);
      }
      return e;
    };
    x.Destroy = function () {};
    x.prototype.b2Joint = function (e) {
      a.b2Assert(e.bodyA != e.bodyB);
      this.m_type = e.type;
      this.m_next = this.m_prev = null;
      this.m_bodyA = e.bodyA;
      this.m_bodyB = e.bodyB;
      this.m_collideConnected = e.collideConnected;
      this.m_islandFlag = !1;
      this.m_userData = e.userData;
    };
    x.prototype.InitVelocityConstraints = function () {};
    x.prototype.SolveVelocityConstraints = function () {};
    x.prototype.FinalizeVelocityConstraints = function () {};
    x.prototype.SolvePositionConstraints = function () {
      return !1;
    };
    l.postDefs.push(function () {
      l.Dynamics.Joints.b2Joint.e_unknownJoint = 0;
      l.Dynamics.Joints.b2Joint.e_revoluteJoint = 1;
      l.Dynamics.Joints.b2Joint.e_prismaticJoint = 2;
      l.Dynamics.Joints.b2Joint.e_distanceJoint = 3;
      l.Dynamics.Joints.b2Joint.e_pulleyJoint = 4;
      l.Dynamics.Joints.b2Joint.e_mouseJoint = 5;
      l.Dynamics.Joints.b2Joint.e_gearJoint = 6;
      l.Dynamics.Joints.b2Joint.e_lineJoint = 7;
      l.Dynamics.Joints.b2Joint.e_weldJoint = 8;
      l.Dynamics.Joints.b2Joint.e_frictionJoint = 9;
      l.Dynamics.Joints.b2Joint.e_inactiveLimit = 0;
      l.Dynamics.Joints.b2Joint.e_atLowerLimit = 1;
      l.Dynamics.Joints.b2Joint.e_atUpperLimit = 2;
      l.Dynamics.Joints.b2Joint.e_equalLimits = 3;
    });
    S.b2JointDef = function () {};
    S.prototype.b2JointDef = function () {
      this.type = x.e_unknownJoint;
      this.bodyB = this.bodyA = this.userData = null;
      this.collideConnected = !1;
    };
    T.b2JointEdge = function () {};
    l.inherit(d, l.Dynamics.Joints.b2Joint);
    d.prototype.__super = l.Dynamics.Joints.b2Joint.prototype;
    d.b2LineJoint = function () {
      l.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchor1 = new h();
      this.m_localAnchor2 = new h();
      this.m_localXAxis1 = new h();
      this.m_localYAxis1 = new h();
      this.m_axis = new h();
      this.m_perp = new h();
      this.m_K = new b();
      this.m_impulse = new h();
    };
    d.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    d.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    d.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new h(a * (this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.x), a * (this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.y));
    };
    d.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_impulse.y;
    };
    d.prototype.GetJointTranslation = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB,
        d = a.GetWorldPoint(this.m_localAnchor1),
        f = b.GetWorldPoint(this.m_localAnchor2);
      b = f.x - d.x;
      d = f.y - d.y;
      a = a.GetWorldVector(this.m_localXAxis1);
      return a.x * b + a.y * d;
    };
    d.prototype.GetJointSpeed = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB;
      var d = a.m_xf.R;
      var f = this.m_localAnchor1.x - a.m_sweep.localCenter.x,
        g = this.m_localAnchor1.y - a.m_sweep.localCenter.y,
        h = d.col1.x * f + d.col2.x * g;
      g = d.col1.y * f + d.col2.y * g;
      f = h;
      d = b.m_xf.R;
      var p = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      h = d.col1.x * p + d.col2.x * c;
      c = d.col1.y * p + d.col2.y * c;
      p = h;
      d = b.m_sweep.c.x + p - (a.m_sweep.c.x + f);
      h = b.m_sweep.c.y + c - (a.m_sweep.c.y + g);
      var k = a.GetWorldVector(this.m_localXAxis1),
        n = a.m_linearVelocity,
        q = b.m_linearVelocity;
      a = a.m_angularVelocity;
      b = b.m_angularVelocity;
      return d * -a * k.y + h * a * k.x + (k.x * (q.x + -b * c - n.x - -a * g) + k.y * (q.y + b * p - n.y - a * f));
    };
    d.prototype.IsLimitEnabled = function () {
      return this.m_enableLimit;
    };
    d.prototype.EnableLimit = function (a) {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_enableLimit = a;
    };
    d.prototype.GetLowerLimit = function () {
      return this.m_lowerTranslation;
    };
    d.prototype.GetUpperLimit = function () {
      return this.m_upperTranslation;
    };
    d.prototype.SetLimits = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_lowerTranslation = a;
      this.m_upperTranslation = b;
    };
    d.prototype.IsMotorEnabled = function () {
      return this.m_enableMotor;
    };
    d.prototype.EnableMotor = function (a) {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_enableMotor = a;
    };
    d.prototype.SetMotorSpeed = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_motorSpeed = a;
    };
    d.prototype.GetMotorSpeed = function () {
      return this.m_motorSpeed;
    };
    d.prototype.SetMaxMotorForce = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_maxMotorForce = a;
    };
    d.prototype.GetMaxMotorForce = function () {
      return this.m_maxMotorForce;
    };
    d.prototype.GetMotorForce = function () {
      return this.m_motorImpulse;
    };
    d.prototype.b2LineJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_localXAxis1.SetV(a.localAxisA);
      this.m_localYAxis1.x = -this.m_localXAxis1.y;
      this.m_localYAxis1.y = this.m_localXAxis1.x;
      this.m_impulse.SetZero();
      this.m_motorImpulse = this.m_motorMass = 0;
      this.m_lowerTranslation = a.lowerTranslation;
      this.m_upperTranslation = a.upperTranslation;
      this.m_maxMotorForce = a.maxMotorForce;
      this.m_motorSpeed = a.motorSpeed;
      this.m_enableLimit = a.enableLimit;
      this.m_enableMotor = a.enableMotor;
      this.m_limitState = x.e_inactiveLimit;
      this.m_axis.SetZero();
      this.m_perp.SetZero();
    };
    d.prototype.InitVelocityConstraints = function (b) {
      var e = this.m_bodyA,
        d = this.m_bodyB;
      this.m_localCenterA.SetV(e.GetLocalCenter());
      this.m_localCenterB.SetV(d.GetLocalCenter());
      var f = e.GetTransform();
      d.GetTransform();
      var g = e.m_xf.R;
      var h = this.m_localAnchor1.x - this.m_localCenterA.x,
        n = this.m_localAnchor1.y - this.m_localCenterA.y;
      var c = g.col1.x * h + g.col2.x * n;
      n = g.col1.y * h + g.col2.y * n;
      h = c;
      g = d.m_xf.R;
      var k = this.m_localAnchor2.x - this.m_localCenterB.x,
        m = this.m_localAnchor2.y - this.m_localCenterB.y;
      c = g.col1.x * k + g.col2.x * m;
      m = g.col1.y * k + g.col2.y * m;
      k = c;
      g = d.m_sweep.c.x + k - e.m_sweep.c.x - h;
      c = d.m_sweep.c.y + m - e.m_sweep.c.y - n;
      this.m_invMassA = e.m_invMass;
      this.m_invMassB = d.m_invMass;
      this.m_invIA = e.m_invI;
      this.m_invIB = d.m_invI;
      this.m_axis.SetV(p.MulMV(f.R, this.m_localXAxis1));
      this.m_a1 = (g + h) * this.m_axis.y - (c + n) * this.m_axis.x;
      this.m_a2 = k * this.m_axis.y - m * this.m_axis.x;
      this.m_motorMass = this.m_invMassA + this.m_invMassB + this.m_invIA * this.m_a1 * this.m_a1 + this.m_invIB * this.m_a2 * this.m_a2;
      this.m_motorMass = this.m_motorMass > Number.MIN_VALUE ? 1 / this.m_motorMass : 0;
      this.m_perp.SetV(p.MulMV(f.R, this.m_localYAxis1));
      this.m_s1 = (g + h) * this.m_perp.y - (c + n) * this.m_perp.x;
      this.m_s2 = k * this.m_perp.y - m * this.m_perp.x;
      f = this.m_invMassA;
      h = this.m_invMassB;
      n = this.m_invIA;
      k = this.m_invIB;
      this.m_K.col1.x = f + h + n * this.m_s1 * this.m_s1 + k * this.m_s2 * this.m_s2;
      this.m_K.col1.y = n * this.m_s1 * this.m_a1 + k * this.m_s2 * this.m_a2;
      this.m_K.col2.x = this.m_K.col1.y;
      this.m_K.col2.y = f + h + n * this.m_a1 * this.m_a1 + k * this.m_a2 * this.m_a2;
      this.m_enableLimit ? (g = this.m_axis.x * g + this.m_axis.y * c, p.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * a.b2_linearSlop ? this.m_limitState = x.e_equalLimits : g <= this.m_lowerTranslation ? this.m_limitState != x.e_atLowerLimit && (this.m_limitState = x.e_atLowerLimit, this.m_impulse.y = 0) : g >= this.m_upperTranslation ? this.m_limitState != x.e_atUpperLimit && (this.m_limitState = x.e_atUpperLimit, this.m_impulse.y = 0) : (this.m_limitState = x.e_inactiveLimit, this.m_impulse.y = 0)) : this.m_limitState = x.e_inactiveLimit;
      0 == this.m_enableMotor && (this.m_motorImpulse = 0);
      b.warmStarting ? (this.m_impulse.x *= b.dtRatio, this.m_impulse.y *= b.dtRatio, this.m_motorImpulse *= b.dtRatio, b = this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.x, g = this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.y) * this.m_axis.y, c = this.m_impulse.x * this.m_s1 + (this.m_motorImpulse + this.m_impulse.y) * this.m_a1, f = this.m_impulse.x * this.m_s2 + (this.m_motorImpulse + this.m_impulse.y) * this.m_a2, e.m_linearVelocity.x -= this.m_invMassA * b, e.m_linearVelocity.y -= this.m_invMassA * g, e.m_angularVelocity -= this.m_invIA * c, d.m_linearVelocity.x += this.m_invMassB * b, d.m_linearVelocity.y += this.m_invMassB * g, d.m_angularVelocity += this.m_invIB * f) : (this.m_impulse.SetZero(), this.m_motorImpulse = 0);
    };
    d.prototype.SolveVelocityConstraints = function (a) {
      var b = this.m_bodyA,
        e = this.m_bodyB,
        f = b.m_linearVelocity,
        d = b.m_angularVelocity,
        g = e.m_linearVelocity,
        n = e.m_angularVelocity;
      if (this.m_enableMotor && this.m_limitState != x.e_equalLimits) {
        var c = this.m_motorMass * (this.m_motorSpeed - (this.m_axis.x * (g.x - f.x) + this.m_axis.y * (g.y - f.y) + this.m_a2 * n - this.m_a1 * d));
        var k = this.m_motorImpulse;
        a = a.dt * this.m_maxMotorForce;
        this.m_motorImpulse = p.Clamp(this.m_motorImpulse + c, -a, a);
        c = this.m_motorImpulse - k;
        k = c * this.m_axis.x;
        a = c * this.m_axis.y;
        var m = c * this.m_a1;
        c *= this.m_a2;
        f.x -= this.m_invMassA * k;
        f.y -= this.m_invMassA * a;
        d -= this.m_invIA * m;
        g.x += this.m_invMassB * k;
        g.y += this.m_invMassB * a;
        n += this.m_invIB * c;
      }
      a = this.m_perp.x * (g.x - f.x) + this.m_perp.y * (g.y - f.y) + this.m_s2 * n - this.m_s1 * d;
      this.m_enableLimit && this.m_limitState != x.e_inactiveLimit ? (m = this.m_axis.x * (g.x - f.x) + this.m_axis.y * (g.y - f.y) + this.m_a2 * n - this.m_a1 * d, k = this.m_impulse.Copy(), c = this.m_K.Solve(new h(), -a, -m), this.m_impulse.Add(c), this.m_limitState == x.e_atLowerLimit ? this.m_impulse.y = p.Max(this.m_impulse.y, 0) : this.m_limitState == x.e_atUpperLimit && (this.m_impulse.y = p.Min(this.m_impulse.y, 0)), a = -a - (this.m_impulse.y - k.y) * this.m_K.col2.x, this.m_impulse.x = 0 != this.m_K.col1.x ? a / this.m_K.col1.x + k.x : k.x, c.x = this.m_impulse.x - k.x, c.y = this.m_impulse.y - k.y, k = c.x * this.m_perp.x + c.y * this.m_axis.x, a = c.x * this.m_perp.y + c.y * this.m_axis.y, m = c.x * this.m_s1 + c.y * this.m_a1, c = c.x * this.m_s2 + c.y * this.m_a2) : (c = 0 != this.m_K.col1.x ? -a / this.m_K.col1.x : 0, this.m_impulse.x += c, k = c * this.m_perp.x, a = c * this.m_perp.y, m = c * this.m_s1, c *= this.m_s2);
      f.x -= this.m_invMassA * k;
      f.y -= this.m_invMassA * a;
      d -= this.m_invIA * m;
      g.x += this.m_invMassB * k;
      g.y += this.m_invMassB * a;
      n += this.m_invIB * c;
      b.m_linearVelocity.SetV(f);
      b.m_angularVelocity = d;
      e.m_linearVelocity.SetV(g);
      e.m_angularVelocity = n;
    };
    d.prototype.SolvePositionConstraints = function () {
      var e = this.m_bodyA,
        d = this.m_bodyB,
        g = e.m_sweep.c,
        f = e.m_sweep.a,
        n = d.m_sweep.c,
        m = d.m_sweep.a,
        u = 0;
      var c = !1;
      var k = 0,
        v = b.FromAngle(f);
      var q = b.FromAngle(m);
      var t = v;
      var w = this.m_localAnchor1.x - this.m_localCenterA.x;
      var x = this.m_localAnchor1.y - this.m_localCenterA.y;
      var A = t.col1.x * w + t.col2.x * x;
      x = t.col1.y * w + t.col2.y * x;
      w = A;
      t = q;
      q = this.m_localAnchor2.x - this.m_localCenterB.x;
      var B = this.m_localAnchor2.y - this.m_localCenterB.y;
      A = t.col1.x * q + t.col2.x * B;
      B = t.col1.y * q + t.col2.y * B;
      q = A;
      t = n.x + q - g.x - w;
      A = n.y + B - g.y - x;
      if (this.m_enableLimit) {
        this.m_axis = p.MulMV(v, this.m_localXAxis1);
        this.m_a1 = (t + w) * this.m_axis.y - (A + x) * this.m_axis.x;
        this.m_a2 = q * this.m_axis.y - B * this.m_axis.x;
        var C = this.m_axis.x * t + this.m_axis.y * A;
        p.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * a.b2_linearSlop ? (k = p.Clamp(C, -a.b2_maxLinearCorrection, a.b2_maxLinearCorrection), u = p.Abs(C), c = !0) : C <= this.m_lowerTranslation ? (k = p.Clamp(C - this.m_lowerTranslation + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0), u = this.m_lowerTranslation - C, c = !0) : C >= this.m_upperTranslation && (k = p.Clamp(C - this.m_upperTranslation + a.b2_linearSlop, 0, a.b2_maxLinearCorrection), u = C - this.m_upperTranslation, c = !0);
      }
      this.m_perp = p.MulMV(v, this.m_localYAxis1);
      this.m_s1 = (t + w) * this.m_perp.y - (A + x) * this.m_perp.x;
      this.m_s2 = q * this.m_perp.y - B * this.m_perp.x;
      v = new h();
      w = this.m_perp.x * t + this.m_perp.y * A;
      u = p.Max(u, p.Abs(w));
      c ? (c = this.m_invMassA, x = this.m_invMassB, q = this.m_invIA, B = this.m_invIB, this.m_K.col1.x = c + x + q * this.m_s1 * this.m_s1 + B * this.m_s2 * this.m_s2, this.m_K.col1.y = q * this.m_s1 * this.m_a1 + B * this.m_s2 * this.m_a2, this.m_K.col2.x = this.m_K.col1.y, this.m_K.col2.y = c + x + q * this.m_a1 * this.m_a1 + B * this.m_a2 * this.m_a2, this.m_K.Solve(v, -w, -k)) : (c = this.m_invMassA, x = this.m_invMassB, q = this.m_invIA, B = this.m_invIB, k = c + x + q * this.m_s1 * this.m_s1 + B * this.m_s2 * this.m_s2, v.x = 0 != k ? -w / k : 0, v.y = 0);
      k = v.x * this.m_perp.x + v.y * this.m_axis.x;
      c = v.x * this.m_perp.y + v.y * this.m_axis.y;
      w = v.x * this.m_s1 + v.y * this.m_a1;
      v = v.x * this.m_s2 + v.y * this.m_a2;
      g.x -= this.m_invMassA * k;
      g.y -= this.m_invMassA * c;
      f -= this.m_invIA * w;
      n.x += this.m_invMassB * k;
      n.y += this.m_invMassB * c;
      m += this.m_invIB * v;
      e.m_sweep.a = f;
      d.m_sweep.a = m;
      e.SynchronizeTransform();
      d.SynchronizeTransform();
      return u <= a.b2_linearSlop && 0 <= a.b2_angularSlop;
    };
    l.inherit(P, l.Dynamics.Joints.b2JointDef);
    P.prototype.__super = l.Dynamics.Joints.b2JointDef.prototype;
    P.b2LineJointDef = function () {
      l.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new h();
      this.localAnchorB = new h();
      this.localAxisA = new h();
    };
    P.prototype.b2LineJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_lineJoint;
      this.localAxisA.Set(1, 0);
      this.enableLimit = !1;
      this.upperTranslation = this.lowerTranslation = 0;
      this.enableMotor = !1;
      this.motorSpeed = this.maxMotorForce = 0;
    };
    P.prototype.Initialize = function (a, b, d, f) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA = this.bodyA.GetLocalPoint(d);
      this.localAnchorB = this.bodyB.GetLocalPoint(d);
      this.localAxisA = this.bodyA.GetLocalVector(f);
    };
    l.inherit(H, l.Dynamics.Joints.b2Joint);
    H.prototype.__super = l.Dynamics.Joints.b2Joint.prototype;
    H.b2MouseJoint = function () {
      l.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.K = new b();
      this.K1 = new b();
      this.K2 = new b();
      this.m_localAnchor = new h();
      this.m_target = new h();
      this.m_impulse = new h();
      this.m_mass = new b();
      this.m_C = new h();
    };
    H.prototype.GetAnchorA = function () {
      return this.m_target;
    };
    H.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor);
    };
    H.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new h(a * this.m_impulse.x, a * this.m_impulse.y);
    };
    H.prototype.GetReactionTorque = function () {
      return 0;
    };
    H.prototype.GetTarget = function () {
      return this.m_target;
    };
    H.prototype.SetTarget = function (a) {
      0 == this.m_bodyB.IsAwake() && this.m_bodyB.SetAwake(!0);
      this.m_target = a;
    };
    H.prototype.GetMaxForce = function () {
      return this.m_maxForce;
    };
    H.prototype.SetMaxForce = function (a) {
      void 0 === a && (a = 0);
      this.m_maxForce = a;
    };
    H.prototype.GetFrequency = function () {
      return this.m_frequencyHz;
    };
    H.prototype.SetFrequency = function (a) {
      void 0 === a && (a = 0);
      this.m_frequencyHz = a;
    };
    H.prototype.GetDampingRatio = function () {
      return this.m_dampingRatio;
    };
    H.prototype.SetDampingRatio = function (a) {
      void 0 === a && (a = 0);
      this.m_dampingRatio = a;
    };
    H.prototype.b2MouseJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_target.SetV(a.target);
      var b = this.m_target.x - this.m_bodyB.m_xf.position.x,
        e = this.m_target.y - this.m_bodyB.m_xf.position.y,
        f = this.m_bodyB.m_xf.R;
      this.m_localAnchor.x = b * f.col1.x + e * f.col1.y;
      this.m_localAnchor.y = b * f.col2.x + e * f.col2.y;
      this.m_maxForce = a.maxForce;
      this.m_impulse.SetZero();
      this.m_frequencyHz = a.frequencyHz;
      this.m_dampingRatio = a.dampingRatio;
      this.m_gamma = this.m_beta = 0;
    };
    H.prototype.InitVelocityConstraints = function (a) {
      var b = this.m_bodyB,
        e = b.GetMass(),
        f = 2 * Math.PI * this.m_frequencyHz,
        d = e * f * f;
      this.m_gamma = a.dt * (2 * e * this.m_dampingRatio * f + a.dt * d);
      this.m_gamma = 0 != this.m_gamma ? 1 / this.m_gamma : 0;
      this.m_beta = a.dt * d * this.m_gamma;
      d = b.m_xf.R;
      e = this.m_localAnchor.x - b.m_sweep.localCenter.x;
      f = this.m_localAnchor.y - b.m_sweep.localCenter.y;
      var g = d.col1.x * e + d.col2.x * f;
      f = d.col1.y * e + d.col2.y * f;
      e = g;
      d = b.m_invMass;
      g = b.m_invI;
      this.K1.col1.x = d;
      this.K1.col2.x = 0;
      this.K1.col1.y = 0;
      this.K1.col2.y = d;
      this.K2.col1.x = g * f * f;
      this.K2.col2.x = -g * e * f;
      this.K2.col1.y = -g * e * f;
      this.K2.col2.y = g * e * e;
      this.K.SetM(this.K1);
      this.K.AddM(this.K2);
      this.K.col1.x += this.m_gamma;
      this.K.col2.y += this.m_gamma;
      this.K.GetInverse(this.m_mass);
      this.m_C.x = b.m_sweep.c.x + e - this.m_target.x;
      this.m_C.y = b.m_sweep.c.y + f - this.m_target.y;
      b.m_angularVelocity *= .98;
      this.m_impulse.x *= a.dtRatio;
      this.m_impulse.y *= a.dtRatio;
      b.m_linearVelocity.x += d * this.m_impulse.x;
      b.m_linearVelocity.y += d * this.m_impulse.y;
      b.m_angularVelocity += g * (e * this.m_impulse.y - f * this.m_impulse.x);
    };
    H.prototype.SolveVelocityConstraints = function (a) {
      var b = this.m_bodyB;
      var e = b.m_xf.R;
      var d = this.m_localAnchor.x - b.m_sweep.localCenter.x,
        g = this.m_localAnchor.y - b.m_sweep.localCenter.y;
      var h = e.col1.x * d + e.col2.x * g;
      g = e.col1.y * d + e.col2.y * g;
      d = h;
      h = b.m_linearVelocity.x + -b.m_angularVelocity * g;
      var p = b.m_linearVelocity.y + b.m_angularVelocity * d;
      e = this.m_mass;
      h = h + this.m_beta * this.m_C.x + this.m_gamma * this.m_impulse.x;
      var c = p + this.m_beta * this.m_C.y + this.m_gamma * this.m_impulse.y;
      p = -(e.col1.x * h + e.col2.x * c);
      c = -(e.col1.y * h + e.col2.y * c);
      e = this.m_impulse.x;
      h = this.m_impulse.y;
      this.m_impulse.x += p;
      this.m_impulse.y += c;
      a = a.dt * this.m_maxForce;
      this.m_impulse.LengthSquared() > a * a && this.m_impulse.Multiply(a / this.m_impulse.Length());
      p = this.m_impulse.x - e;
      c = this.m_impulse.y - h;
      b.m_linearVelocity.x += b.m_invMass * p;
      b.m_linearVelocity.y += b.m_invMass * c;
      b.m_angularVelocity += b.m_invI * (d * c - g * p);
    };
    H.prototype.SolvePositionConstraints = function () {
      return !0;
    };
    l.inherit(J, l.Dynamics.Joints.b2JointDef);
    J.prototype.__super = l.Dynamics.Joints.b2JointDef.prototype;
    J.b2MouseJointDef = function () {
      l.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.target = new h();
    };
    J.prototype.b2MouseJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_mouseJoint;
      this.maxForce = 0;
      this.frequencyHz = 5;
      this.dampingRatio = .7;
    };
    l.inherit(C, l.Dynamics.Joints.b2Joint);
    C.prototype.__super = l.Dynamics.Joints.b2Joint.prototype;
    C.b2PrismaticJoint = function () {
      l.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchor1 = new h();
      this.m_localAnchor2 = new h();
      this.m_localXAxis1 = new h();
      this.m_localYAxis1 = new h();
      this.m_axis = new h();
      this.m_perp = new h();
      this.m_K = new n();
      this.m_impulse = new g();
    };
    C.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    C.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    C.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new h(a * (this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.x), a * (this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.y));
    };
    C.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_impulse.y;
    };
    C.prototype.GetJointTranslation = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB,
        d = a.GetWorldPoint(this.m_localAnchor1),
        f = b.GetWorldPoint(this.m_localAnchor2);
      b = f.x - d.x;
      d = f.y - d.y;
      a = a.GetWorldVector(this.m_localXAxis1);
      return a.x * b + a.y * d;
    };
    C.prototype.GetJointSpeed = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB;
      var d = a.m_xf.R;
      var f = this.m_localAnchor1.x - a.m_sweep.localCenter.x,
        g = this.m_localAnchor1.y - a.m_sweep.localCenter.y,
        h = d.col1.x * f + d.col2.x * g;
      g = d.col1.y * f + d.col2.y * g;
      f = h;
      d = b.m_xf.R;
      var p = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      h = d.col1.x * p + d.col2.x * c;
      c = d.col1.y * p + d.col2.y * c;
      p = h;
      d = b.m_sweep.c.x + p - (a.m_sweep.c.x + f);
      h = b.m_sweep.c.y + c - (a.m_sweep.c.y + g);
      var k = a.GetWorldVector(this.m_localXAxis1),
        n = a.m_linearVelocity,
        m = b.m_linearVelocity;
      a = a.m_angularVelocity;
      b = b.m_angularVelocity;
      return d * -a * k.y + h * a * k.x + (k.x * (m.x + -b * c - n.x - -a * g) + k.y * (m.y + b * p - n.y - a * f));
    };
    C.prototype.IsLimitEnabled = function () {
      return this.m_enableLimit;
    };
    C.prototype.EnableLimit = function (a) {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_enableLimit = a;
    };
    C.prototype.GetLowerLimit = function () {
      return this.m_lowerTranslation;
    };
    C.prototype.GetUpperLimit = function () {
      return this.m_upperTranslation;
    };
    C.prototype.SetLimits = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_lowerTranslation = a;
      this.m_upperTranslation = b;
    };
    C.prototype.IsMotorEnabled = function () {
      return this.m_enableMotor;
    };
    C.prototype.EnableMotor = function (a) {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_enableMotor = a;
    };
    C.prototype.SetMotorSpeed = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_motorSpeed = a;
    };
    C.prototype.GetMotorSpeed = function () {
      return this.m_motorSpeed;
    };
    C.prototype.SetMaxMotorForce = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_maxMotorForce = a;
    };
    C.prototype.GetMotorForce = function () {
      return this.m_motorImpulse;
    };
    C.prototype.b2PrismaticJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_localXAxis1.SetV(a.localAxisA);
      this.m_localYAxis1.x = -this.m_localXAxis1.y;
      this.m_localYAxis1.y = this.m_localXAxis1.x;
      this.m_refAngle = a.referenceAngle;
      this.m_impulse.SetZero();
      this.m_motorImpulse = this.m_motorMass = 0;
      this.m_lowerTranslation = a.lowerTranslation;
      this.m_upperTranslation = a.upperTranslation;
      this.m_maxMotorForce = a.maxMotorForce;
      this.m_motorSpeed = a.motorSpeed;
      this.m_enableLimit = a.enableLimit;
      this.m_enableMotor = a.enableMotor;
      this.m_limitState = x.e_inactiveLimit;
      this.m_axis.SetZero();
      this.m_perp.SetZero();
    };
    C.prototype.InitVelocityConstraints = function (b) {
      var e = this.m_bodyA,
        d = this.m_bodyB;
      this.m_localCenterA.SetV(e.GetLocalCenter());
      this.m_localCenterB.SetV(d.GetLocalCenter());
      var f = e.GetTransform();
      d.GetTransform();
      var g = e.m_xf.R;
      var h = this.m_localAnchor1.x - this.m_localCenterA.x,
        n = this.m_localAnchor1.y - this.m_localCenterA.y;
      var c = g.col1.x * h + g.col2.x * n;
      n = g.col1.y * h + g.col2.y * n;
      h = c;
      g = d.m_xf.R;
      var k = this.m_localAnchor2.x - this.m_localCenterB.x,
        m = this.m_localAnchor2.y - this.m_localCenterB.y;
      c = g.col1.x * k + g.col2.x * m;
      m = g.col1.y * k + g.col2.y * m;
      k = c;
      g = d.m_sweep.c.x + k - e.m_sweep.c.x - h;
      c = d.m_sweep.c.y + m - e.m_sweep.c.y - n;
      this.m_invMassA = e.m_invMass;
      this.m_invMassB = d.m_invMass;
      this.m_invIA = e.m_invI;
      this.m_invIB = d.m_invI;
      this.m_axis.SetV(p.MulMV(f.R, this.m_localXAxis1));
      this.m_a1 = (g + h) * this.m_axis.y - (c + n) * this.m_axis.x;
      this.m_a2 = k * this.m_axis.y - m * this.m_axis.x;
      this.m_motorMass = this.m_invMassA + this.m_invMassB + this.m_invIA * this.m_a1 * this.m_a1 + this.m_invIB * this.m_a2 * this.m_a2;
      this.m_motorMass > Number.MIN_VALUE && (this.m_motorMass = 1 / this.m_motorMass);
      this.m_perp.SetV(p.MulMV(f.R, this.m_localYAxis1));
      this.m_s1 = (g + h) * this.m_perp.y - (c + n) * this.m_perp.x;
      this.m_s2 = k * this.m_perp.y - m * this.m_perp.x;
      f = this.m_invMassA;
      h = this.m_invMassB;
      n = this.m_invIA;
      k = this.m_invIB;
      this.m_K.col1.x = f + h + n * this.m_s1 * this.m_s1 + k * this.m_s2 * this.m_s2;
      this.m_K.col1.y = n * this.m_s1 + k * this.m_s2;
      this.m_K.col1.z = n * this.m_s1 * this.m_a1 + k * this.m_s2 * this.m_a2;
      this.m_K.col2.x = this.m_K.col1.y;
      this.m_K.col2.y = n + k;
      this.m_K.col2.z = n * this.m_a1 + k * this.m_a2;
      this.m_K.col3.x = this.m_K.col1.z;
      this.m_K.col3.y = this.m_K.col2.z;
      this.m_K.col3.z = f + h + n * this.m_a1 * this.m_a1 + k * this.m_a2 * this.m_a2;
      this.m_enableLimit ? (g = this.m_axis.x * g + this.m_axis.y * c, p.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * a.b2_linearSlop ? this.m_limitState = x.e_equalLimits : g <= this.m_lowerTranslation ? this.m_limitState != x.e_atLowerLimit && (this.m_limitState = x.e_atLowerLimit, this.m_impulse.z = 0) : g >= this.m_upperTranslation ? this.m_limitState != x.e_atUpperLimit && (this.m_limitState = x.e_atUpperLimit, this.m_impulse.z = 0) : (this.m_limitState = x.e_inactiveLimit, this.m_impulse.z = 0)) : this.m_limitState = x.e_inactiveLimit;
      0 == this.m_enableMotor && (this.m_motorImpulse = 0);
      b.warmStarting ? (this.m_impulse.x *= b.dtRatio, this.m_impulse.y *= b.dtRatio, this.m_motorImpulse *= b.dtRatio, b = this.m_impulse.x * this.m_perp.x + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.x, g = this.m_impulse.x * this.m_perp.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_axis.y, c = this.m_impulse.x * this.m_s1 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a1, f = this.m_impulse.x * this.m_s2 + this.m_impulse.y + (this.m_motorImpulse + this.m_impulse.z) * this.m_a2, e.m_linearVelocity.x -= this.m_invMassA * b, e.m_linearVelocity.y -= this.m_invMassA * g, e.m_angularVelocity -= this.m_invIA * c, d.m_linearVelocity.x += this.m_invMassB * b, d.m_linearVelocity.y += this.m_invMassB * g, d.m_angularVelocity += this.m_invIB * f) : (this.m_impulse.SetZero(), this.m_motorImpulse = 0);
    };
    C.prototype.SolveVelocityConstraints = function (a) {
      var b = this.m_bodyA,
        e = this.m_bodyB,
        d = b.m_linearVelocity,
        n = b.m_angularVelocity,
        m = e.m_linearVelocity,
        u = e.m_angularVelocity;
      if (this.m_enableMotor && this.m_limitState != x.e_equalLimits) {
        var c = this.m_motorMass * (this.m_motorSpeed - (this.m_axis.x * (m.x - d.x) + this.m_axis.y * (m.y - d.y) + this.m_a2 * u - this.m_a1 * n));
        var k = this.m_motorImpulse;
        a = a.dt * this.m_maxMotorForce;
        this.m_motorImpulse = p.Clamp(this.m_motorImpulse + c, -a, a);
        c = this.m_motorImpulse - k;
        k = c * this.m_axis.x;
        a = c * this.m_axis.y;
        var v = c * this.m_a1;
        c *= this.m_a2;
        d.x -= this.m_invMassA * k;
        d.y -= this.m_invMassA * a;
        n -= this.m_invIA * v;
        m.x += this.m_invMassB * k;
        m.y += this.m_invMassB * a;
        u += this.m_invIB * c;
      }
      v = this.m_perp.x * (m.x - d.x) + this.m_perp.y * (m.y - d.y) + this.m_s2 * u - this.m_s1 * n;
      a = u - n;
      this.m_enableLimit && this.m_limitState != x.e_inactiveLimit ? (c = this.m_axis.x * (m.x - d.x) + this.m_axis.y * (m.y - d.y) + this.m_a2 * u - this.m_a1 * n, k = this.m_impulse.Copy(), c = this.m_K.Solve33(new g(), -v, -a, -c), this.m_impulse.Add(c), this.m_limitState == x.e_atLowerLimit ? this.m_impulse.z = p.Max(this.m_impulse.z, 0) : this.m_limitState == x.e_atUpperLimit && (this.m_impulse.z = p.Min(this.m_impulse.z, 0)), v = -v - (this.m_impulse.z - k.z) * this.m_K.col3.x, a = -a - (this.m_impulse.z - k.z) * this.m_K.col3.y, a = this.m_K.Solve22(new h(), v, a), a.x += k.x, a.y += k.y, this.m_impulse.x = a.x, this.m_impulse.y = a.y, c.x = this.m_impulse.x - k.x, c.y = this.m_impulse.y - k.y, c.z = this.m_impulse.z - k.z, k = c.x * this.m_perp.x + c.z * this.m_axis.x, a = c.x * this.m_perp.y + c.z * this.m_axis.y, v = c.x * this.m_s1 + c.y + c.z * this.m_a1, c = c.x * this.m_s2 + c.y + c.z * this.m_a2) : (c = this.m_K.Solve22(new h(), -v, -a), this.m_impulse.x += c.x, this.m_impulse.y += c.y, k = c.x * this.m_perp.x, a = c.x * this.m_perp.y, v = c.x * this.m_s1 + c.y, c = c.x * this.m_s2 + c.y);
      d.x -= this.m_invMassA * k;
      d.y -= this.m_invMassA * a;
      n -= this.m_invIA * v;
      m.x += this.m_invMassB * k;
      m.y += this.m_invMassB * a;
      u += this.m_invIB * c;
      b.m_linearVelocity.SetV(d);
      b.m_angularVelocity = n;
      e.m_linearVelocity.SetV(m);
      e.m_angularVelocity = u;
    };
    C.prototype.SolvePositionConstraints = function () {
      var e = this.m_bodyA,
        d = this.m_bodyB,
        n = e.m_sweep.c,
        f = e.m_sweep.a,
        m = d.m_sweep.c,
        z = d.m_sweep.a,
        u = 0;
      var c = !1;
      var k = 0,
        v = b.FromAngle(f),
        q = b.FromAngle(z);
      var t = v;
      var w = this.m_localAnchor1.x - this.m_localCenterA.x;
      var x = this.m_localAnchor1.y - this.m_localCenterA.y;
      var A = t.col1.x * w + t.col2.x * x;
      x = t.col1.y * w + t.col2.y * x;
      w = A;
      t = q;
      q = this.m_localAnchor2.x - this.m_localCenterB.x;
      var B = this.m_localAnchor2.y - this.m_localCenterB.y;
      A = t.col1.x * q + t.col2.x * B;
      B = t.col1.y * q + t.col2.y * B;
      q = A;
      t = m.x + q - n.x - w;
      A = m.y + B - n.y - x;
      if (this.m_enableLimit) {
        this.m_axis = p.MulMV(v, this.m_localXAxis1);
        this.m_a1 = (t + w) * this.m_axis.y - (A + x) * this.m_axis.x;
        this.m_a2 = q * this.m_axis.y - B * this.m_axis.x;
        var C = this.m_axis.x * t + this.m_axis.y * A;
        p.Abs(this.m_upperTranslation - this.m_lowerTranslation) < 2 * a.b2_linearSlop ? (k = p.Clamp(C, -a.b2_maxLinearCorrection, a.b2_maxLinearCorrection), u = p.Abs(C), c = !0) : C <= this.m_lowerTranslation ? (k = p.Clamp(C - this.m_lowerTranslation + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0), u = this.m_lowerTranslation - C, c = !0) : C >= this.m_upperTranslation && (k = p.Clamp(C - this.m_upperTranslation + a.b2_linearSlop, 0, a.b2_maxLinearCorrection), u = C - this.m_upperTranslation, c = !0);
      }
      this.m_perp = p.MulMV(v, this.m_localYAxis1);
      this.m_s1 = (t + w) * this.m_perp.y - (A + x) * this.m_perp.x;
      this.m_s2 = q * this.m_perp.y - B * this.m_perp.x;
      v = new g();
      x = this.m_perp.x * t + this.m_perp.y * A;
      q = z - f - this.m_refAngle;
      u = p.Max(u, p.Abs(x));
      w = p.Abs(q);
      c ? (c = this.m_invMassA, B = this.m_invMassB, t = this.m_invIA, A = this.m_invIB, this.m_K.col1.x = c + B + t * this.m_s1 * this.m_s1 + A * this.m_s2 * this.m_s2, this.m_K.col1.y = t * this.m_s1 + A * this.m_s2, this.m_K.col1.z = t * this.m_s1 * this.m_a1 + A * this.m_s2 * this.m_a2, this.m_K.col2.x = this.m_K.col1.y, this.m_K.col2.y = t + A, this.m_K.col2.z = t * this.m_a1 + A * this.m_a2, this.m_K.col3.x = this.m_K.col1.z, this.m_K.col3.y = this.m_K.col2.z, this.m_K.col3.z = c + B + t * this.m_a1 * this.m_a1 + A * this.m_a2 * this.m_a2, this.m_K.Solve33(v, -x, -q, -k)) : (c = this.m_invMassA, B = this.m_invMassB, t = this.m_invIA, A = this.m_invIB, k = t * this.m_s1 + A * this.m_s2, C = t + A, this.m_K.col1.Set(c + B + t * this.m_s1 * this.m_s1 + A * this.m_s2 * this.m_s2, k, 0), this.m_K.col2.Set(k, C, 0), k = this.m_K.Solve22(new h(), -x, -q), v.x = k.x, v.y = k.y, v.z = 0);
      k = v.x * this.m_perp.x + v.z * this.m_axis.x;
      c = v.x * this.m_perp.y + v.z * this.m_axis.y;
      x = v.x * this.m_s1 + v.y + v.z * this.m_a1;
      v = v.x * this.m_s2 + v.y + v.z * this.m_a2;
      n.x -= this.m_invMassA * k;
      n.y -= this.m_invMassA * c;
      f -= this.m_invIA * x;
      m.x += this.m_invMassB * k;
      m.y += this.m_invMassB * c;
      z += this.m_invIB * v;
      e.m_sweep.a = f;
      d.m_sweep.a = z;
      e.SynchronizeTransform();
      d.SynchronizeTransform();
      return u <= a.b2_linearSlop && w <= a.b2_angularSlop;
    };
    l.inherit(Q, l.Dynamics.Joints.b2JointDef);
    Q.prototype.__super = l.Dynamics.Joints.b2JointDef.prototype;
    Q.b2PrismaticJointDef = function () {
      l.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new h();
      this.localAnchorB = new h();
      this.localAxisA = new h();
    };
    Q.prototype.b2PrismaticJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_prismaticJoint;
      this.localAxisA.Set(1, 0);
      this.referenceAngle = 0;
      this.enableLimit = !1;
      this.upperTranslation = this.lowerTranslation = 0;
      this.enableMotor = !1;
      this.motorSpeed = this.maxMotorForce = 0;
    };
    Q.prototype.Initialize = function (a, b, d, f) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA = this.bodyA.GetLocalPoint(d);
      this.localAnchorB = this.bodyB.GetLocalPoint(d);
      this.localAxisA = this.bodyA.GetLocalVector(f);
      this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle();
    };
    l.inherit(B, l.Dynamics.Joints.b2Joint);
    B.prototype.__super = l.Dynamics.Joints.b2Joint.prototype;
    B.b2PulleyJoint = function () {
      l.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_groundAnchor1 = new h();
      this.m_groundAnchor2 = new h();
      this.m_localAnchor1 = new h();
      this.m_localAnchor2 = new h();
      this.m_u1 = new h();
      this.m_u2 = new h();
    };
    B.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    B.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    B.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new h(a * this.m_impulse * this.m_u2.x, a * this.m_impulse * this.m_u2.y);
    };
    B.prototype.GetReactionTorque = function () {
      return 0;
    };
    B.prototype.GetGroundAnchorA = function () {
      var a = this.m_ground.m_xf.position.Copy();
      a.Add(this.m_groundAnchor1);
      return a;
    };
    B.prototype.GetGroundAnchorB = function () {
      var a = this.m_ground.m_xf.position.Copy();
      a.Add(this.m_groundAnchor2);
      return a;
    };
    B.prototype.GetLength1 = function () {
      var a = this.m_bodyA.GetWorldPoint(this.m_localAnchor1),
        b = a.x - (this.m_ground.m_xf.position.x + this.m_groundAnchor1.x);
      a = a.y - (this.m_ground.m_xf.position.y + this.m_groundAnchor1.y);
      return Math.sqrt(b * b + a * a);
    };
    B.prototype.GetLength2 = function () {
      var a = this.m_bodyB.GetWorldPoint(this.m_localAnchor2),
        b = a.x - (this.m_ground.m_xf.position.x + this.m_groundAnchor2.x);
      a = a.y - (this.m_ground.m_xf.position.y + this.m_groundAnchor2.y);
      return Math.sqrt(b * b + a * a);
    };
    B.prototype.GetRatio = function () {
      return this.m_ratio;
    };
    B.prototype.b2PulleyJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_ground = this.m_bodyA.m_world.m_groundBody;
      this.m_groundAnchor1.x = a.groundAnchorA.x - this.m_ground.m_xf.position.x;
      this.m_groundAnchor1.y = a.groundAnchorA.y - this.m_ground.m_xf.position.y;
      this.m_groundAnchor2.x = a.groundAnchorB.x - this.m_ground.m_xf.position.x;
      this.m_groundAnchor2.y = a.groundAnchorB.y - this.m_ground.m_xf.position.y;
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_ratio = a.ratio;
      this.m_constant = a.lengthA + this.m_ratio * a.lengthB;
      this.m_maxLength1 = p.Min(a.maxLengthA, this.m_constant - this.m_ratio * B.b2_minPulleyLength);
      this.m_maxLength2 = p.Min(a.maxLengthB, (this.m_constant - B.b2_minPulleyLength) / this.m_ratio);
      this.m_limitImpulse2 = this.m_limitImpulse1 = this.m_impulse = 0;
    };
    B.prototype.InitVelocityConstraints = function (b) {
      var e = this.m_bodyA,
        d = this.m_bodyB;
      var f = e.m_xf.R;
      var g = this.m_localAnchor1.x - e.m_sweep.localCenter.x,
        h = this.m_localAnchor1.y - e.m_sweep.localCenter.y,
        n = f.col1.x * g + f.col2.x * h;
      h = f.col1.y * g + f.col2.y * h;
      g = n;
      f = d.m_xf.R;
      var c = this.m_localAnchor2.x - d.m_sweep.localCenter.x,
        k = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
      n = f.col1.x * c + f.col2.x * k;
      k = f.col1.y * c + f.col2.y * k;
      c = n;
      f = d.m_sweep.c.x + c;
      n = d.m_sweep.c.y + k;
      var p = this.m_ground.m_xf.position.x + this.m_groundAnchor2.x,
        m = this.m_ground.m_xf.position.y + this.m_groundAnchor2.y;
      this.m_u1.Set(e.m_sweep.c.x + g - (this.m_ground.m_xf.position.x + this.m_groundAnchor1.x), e.m_sweep.c.y + h - (this.m_ground.m_xf.position.y + this.m_groundAnchor1.y));
      this.m_u2.Set(f - p, n - m);
      f = this.m_u1.Length();
      n = this.m_u2.Length();
      f > a.b2_linearSlop ? this.m_u1.Multiply(1 / f) : this.m_u1.SetZero();
      n > a.b2_linearSlop ? this.m_u2.Multiply(1 / n) : this.m_u2.SetZero();
      0 < this.m_constant - f - this.m_ratio * n ? (this.m_state = x.e_inactiveLimit, this.m_impulse = 0) : this.m_state = x.e_atUpperLimit;
      f < this.m_maxLength1 ? (this.m_limitState1 = x.e_inactiveLimit, this.m_limitImpulse1 = 0) : this.m_limitState1 = x.e_atUpperLimit;
      n < this.m_maxLength2 ? (this.m_limitState2 = x.e_inactiveLimit, this.m_limitImpulse2 = 0) : this.m_limitState2 = x.e_atUpperLimit;
      f = g * this.m_u1.y - h * this.m_u1.x;
      n = c * this.m_u2.y - k * this.m_u2.x;
      this.m_limitMass1 = e.m_invMass + e.m_invI * f * f;
      this.m_limitMass2 = d.m_invMass + d.m_invI * n * n;
      this.m_pulleyMass = this.m_limitMass1 + this.m_ratio * this.m_ratio * this.m_limitMass2;
      this.m_limitMass1 = 1 / this.m_limitMass1;
      this.m_limitMass2 = 1 / this.m_limitMass2;
      this.m_pulleyMass = 1 / this.m_pulleyMass;
      b.warmStarting ? (this.m_impulse *= b.dtRatio, this.m_limitImpulse1 *= b.dtRatio, this.m_limitImpulse2 *= b.dtRatio, b = (-this.m_impulse - this.m_limitImpulse1) * this.m_u1.x, f = (-this.m_impulse - this.m_limitImpulse1) * this.m_u1.y, n = (-this.m_ratio * this.m_impulse - this.m_limitImpulse2) * this.m_u2.x, p = (-this.m_ratio * this.m_impulse - this.m_limitImpulse2) * this.m_u2.y, e.m_linearVelocity.x += e.m_invMass * b, e.m_linearVelocity.y += e.m_invMass * f, e.m_angularVelocity += e.m_invI * (g * f - h * b), d.m_linearVelocity.x += d.m_invMass * n, d.m_linearVelocity.y += d.m_invMass * p, d.m_angularVelocity += d.m_invI * (c * p - k * n)) : this.m_limitImpulse2 = this.m_limitImpulse1 = this.m_impulse = 0;
    };
    B.prototype.SolveVelocityConstraints = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB;
      var d = a.m_xf.R;
      var f = this.m_localAnchor1.x - a.m_sweep.localCenter.x,
        g = this.m_localAnchor1.y - a.m_sweep.localCenter.y,
        h = d.col1.x * f + d.col2.x * g;
      g = d.col1.y * f + d.col2.y * g;
      f = h;
      d = b.m_xf.R;
      var n = this.m_localAnchor2.x - b.m_sweep.localCenter.x,
        c = this.m_localAnchor2.y - b.m_sweep.localCenter.y;
      h = d.col1.x * n + d.col2.x * c;
      c = d.col1.y * n + d.col2.y * c;
      n = h;
      if (this.m_state == x.e_atUpperLimit) {
        d = a.m_linearVelocity.x + -a.m_angularVelocity * g;
        h = a.m_linearVelocity.y + a.m_angularVelocity * f;
        var k = b.m_linearVelocity.x + -b.m_angularVelocity * c;
        var m = b.m_linearVelocity.y + b.m_angularVelocity * n;
        d = -(this.m_u1.x * d + this.m_u1.y * h) - this.m_ratio * (this.m_u2.x * k + this.m_u2.y * m);
        m = this.m_pulleyMass * -d;
        d = this.m_impulse;
        this.m_impulse = p.Max(0, this.m_impulse + m);
        m = this.m_impulse - d;
        d = -m * this.m_u1.x;
        h = -m * this.m_u1.y;
        k = -this.m_ratio * m * this.m_u2.x;
        m = -this.m_ratio * m * this.m_u2.y;
        a.m_linearVelocity.x += a.m_invMass * d;
        a.m_linearVelocity.y += a.m_invMass * h;
        a.m_angularVelocity += a.m_invI * (f * h - g * d);
        b.m_linearVelocity.x += b.m_invMass * k;
        b.m_linearVelocity.y += b.m_invMass * m;
        b.m_angularVelocity += b.m_invI * (n * m - c * k);
      }
      this.m_limitState1 == x.e_atUpperLimit && (d = a.m_linearVelocity.x + -a.m_angularVelocity * g, h = a.m_linearVelocity.y + a.m_angularVelocity * f, d = -(this.m_u1.x * d + this.m_u1.y * h), m = -this.m_limitMass1 * d, d = this.m_limitImpulse1, this.m_limitImpulse1 = p.Max(0, this.m_limitImpulse1 + m), m = this.m_limitImpulse1 - d, d = -m * this.m_u1.x, h = -m * this.m_u1.y, a.m_linearVelocity.x += a.m_invMass * d, a.m_linearVelocity.y += a.m_invMass * h, a.m_angularVelocity += a.m_invI * (f * h - g * d));
      this.m_limitState2 == x.e_atUpperLimit && (k = b.m_linearVelocity.x + -b.m_angularVelocity * c, m = b.m_linearVelocity.y + b.m_angularVelocity * n, d = -(this.m_u2.x * k + this.m_u2.y * m), m = -this.m_limitMass2 * d, d = this.m_limitImpulse2, this.m_limitImpulse2 = p.Max(0, this.m_limitImpulse2 + m), m = this.m_limitImpulse2 - d, k = -m * this.m_u2.x, m = -m * this.m_u2.y, b.m_linearVelocity.x += b.m_invMass * k, b.m_linearVelocity.y += b.m_invMass * m, b.m_angularVelocity += b.m_invI * (n * m - c * k));
    };
    B.prototype.SolvePositionConstraints = function () {
      var b = this.m_bodyA,
        d = this.m_bodyB,
        g = this.m_ground.m_xf.position.x + this.m_groundAnchor1.x,
        f = this.m_ground.m_xf.position.y + this.m_groundAnchor1.y,
        h = this.m_ground.m_xf.position.x + this.m_groundAnchor2.x,
        n = this.m_ground.m_xf.position.y + this.m_groundAnchor2.y,
        m = 0;
      if (this.m_state == x.e_atUpperLimit) {
        var c = b.m_xf.R;
        var k = this.m_localAnchor1.x - b.m_sweep.localCenter.x;
        var v = this.m_localAnchor1.y - b.m_sweep.localCenter.y;
        var q = c.col1.x * k + c.col2.x * v;
        v = c.col1.y * k + c.col2.y * v;
        k = q;
        c = d.m_xf.R;
        var t = this.m_localAnchor2.x - d.m_sweep.localCenter.x;
        var u = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
        q = c.col1.x * t + c.col2.x * u;
        u = c.col1.y * t + c.col2.y * u;
        t = q;
        c = b.m_sweep.c.x + k;
        q = b.m_sweep.c.y + v;
        var w = d.m_sweep.c.x + t;
        var A = d.m_sweep.c.y + u;
        this.m_u1.Set(c - g, q - f);
        this.m_u2.Set(w - h, A - n);
        c = this.m_u1.Length();
        q = this.m_u2.Length();
        c > a.b2_linearSlop ? this.m_u1.Multiply(1 / c) : this.m_u1.SetZero();
        q > a.b2_linearSlop ? this.m_u2.Multiply(1 / q) : this.m_u2.SetZero();
        c = this.m_constant - c - this.m_ratio * q;
        m = p.Max(m, -c);
        c = p.Clamp(c + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0);
        A = -this.m_pulleyMass * c;
        c = -A * this.m_u1.x;
        q = -A * this.m_u1.y;
        w = -this.m_ratio * A * this.m_u2.x;
        A = -this.m_ratio * A * this.m_u2.y;
        b.m_sweep.c.x += b.m_invMass * c;
        b.m_sweep.c.y += b.m_invMass * q;
        b.m_sweep.a += b.m_invI * (k * q - v * c);
        d.m_sweep.c.x += d.m_invMass * w;
        d.m_sweep.c.y += d.m_invMass * A;
        d.m_sweep.a += d.m_invI * (t * A - u * w);
        b.SynchronizeTransform();
        d.SynchronizeTransform();
      }
      this.m_limitState1 == x.e_atUpperLimit && (c = b.m_xf.R, k = this.m_localAnchor1.x - b.m_sweep.localCenter.x, v = this.m_localAnchor1.y - b.m_sweep.localCenter.y, q = c.col1.x * k + c.col2.x * v, v = c.col1.y * k + c.col2.y * v, k = q, c = b.m_sweep.c.x + k, q = b.m_sweep.c.y + v, this.m_u1.Set(c - g, q - f), c = this.m_u1.Length(), c > a.b2_linearSlop ? (this.m_u1.x *= 1 / c, this.m_u1.y *= 1 / c) : this.m_u1.SetZero(), c = this.m_maxLength1 - c, m = p.Max(m, -c), c = p.Clamp(c + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0), A = -this.m_limitMass1 * c, c = -A * this.m_u1.x, q = -A * this.m_u1.y, b.m_sweep.c.x += b.m_invMass * c, b.m_sweep.c.y += b.m_invMass * q, b.m_sweep.a += b.m_invI * (k * q - v * c), b.SynchronizeTransform());
      this.m_limitState2 == x.e_atUpperLimit && (c = d.m_xf.R, t = this.m_localAnchor2.x - d.m_sweep.localCenter.x, u = this.m_localAnchor2.y - d.m_sweep.localCenter.y, q = c.col1.x * t + c.col2.x * u, u = c.col1.y * t + c.col2.y * u, t = q, w = d.m_sweep.c.x + t, A = d.m_sweep.c.y + u, this.m_u2.Set(w - h, A - n), q = this.m_u2.Length(), q > a.b2_linearSlop ? (this.m_u2.x *= 1 / q, this.m_u2.y *= 1 / q) : this.m_u2.SetZero(), c = this.m_maxLength2 - q, m = p.Max(m, -c), c = p.Clamp(c + a.b2_linearSlop, -a.b2_maxLinearCorrection, 0), A = -this.m_limitMass2 * c, w = -A * this.m_u2.x, A = -A * this.m_u2.y, d.m_sweep.c.x += d.m_invMass * w, d.m_sweep.c.y += d.m_invMass * A, d.m_sweep.a += d.m_invI * (t * A - u * w), d.SynchronizeTransform());
      return m < a.b2_linearSlop;
    };
    l.postDefs.push(function () {
      l.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength = 2;
    });
    l.inherit(V, l.Dynamics.Joints.b2JointDef);
    V.prototype.__super = l.Dynamics.Joints.b2JointDef.prototype;
    V.b2PulleyJointDef = function () {
      l.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.groundAnchorA = new h();
      this.groundAnchorB = new h();
      this.localAnchorA = new h();
      this.localAnchorB = new h();
    };
    V.prototype.b2PulleyJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_pulleyJoint;
      this.groundAnchorA.Set(-1, 1);
      this.groundAnchorB.Set(1, 1);
      this.localAnchorA.Set(-1, 0);
      this.localAnchorB.Set(1, 0);
      this.maxLengthB = this.lengthB = this.maxLengthA = this.lengthA = 0;
      this.ratio = 1;
      this.collideConnected = !0;
    };
    V.prototype.Initialize = function (a, b, d, f, g, h, n) {
      void 0 === n && (n = 0);
      this.bodyA = a;
      this.bodyB = b;
      this.groundAnchorA.SetV(d);
      this.groundAnchorB.SetV(f);
      this.localAnchorA = this.bodyA.GetLocalPoint(g);
      this.localAnchorB = this.bodyB.GetLocalPoint(h);
      a = g.x - d.x;
      d = g.y - d.y;
      this.lengthA = Math.sqrt(a * a + d * d);
      d = h.x - f.x;
      f = h.y - f.y;
      this.lengthB = Math.sqrt(d * d + f * f);
      this.ratio = n;
      n = this.lengthA + this.ratio * this.lengthB;
      this.maxLengthA = n - this.ratio * B.b2_minPulleyLength;
      this.maxLengthB = (n - B.b2_minPulleyLength) / this.ratio;
    };
    l.inherit(I, l.Dynamics.Joints.b2Joint);
    I.prototype.__super = l.Dynamics.Joints.b2Joint.prototype;
    I.b2RevoluteJoint = function () {
      l.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.K = new b();
      this.K1 = new b();
      this.K2 = new b();
      this.K3 = new b();
      this.impulse3 = new g();
      this.impulse2 = new h();
      this.reduced = new h();
      this.m_localAnchor1 = new h();
      this.m_localAnchor2 = new h();
      this.m_impulse = new g();
      this.m_mass = new n();
    };
    I.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchor1);
    };
    I.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchor2);
    };
    I.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new h(a * this.m_impulse.x, a * this.m_impulse.y);
    };
    I.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_impulse.z;
    };
    I.prototype.GetJointAngle = function () {
      return this.m_bodyB.m_sweep.a - this.m_bodyA.m_sweep.a - this.m_referenceAngle;
    };
    I.prototype.GetJointSpeed = function () {
      return this.m_bodyB.m_angularVelocity - this.m_bodyA.m_angularVelocity;
    };
    I.prototype.IsLimitEnabled = function () {
      return this.m_enableLimit;
    };
    I.prototype.EnableLimit = function (a) {
      this.m_enableLimit = a;
    };
    I.prototype.GetLowerLimit = function () {
      return this.m_lowerAngle;
    };
    I.prototype.GetUpperLimit = function () {
      return this.m_upperAngle;
    };
    I.prototype.SetLimits = function (a, b) {
      void 0 === a && (a = 0);
      void 0 === b && (b = 0);
      this.m_lowerAngle = a;
      this.m_upperAngle = b;
    };
    I.prototype.IsMotorEnabled = function () {
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      return this.m_enableMotor;
    };
    I.prototype.EnableMotor = function (a) {
      this.m_enableMotor = a;
    };
    I.prototype.SetMotorSpeed = function (a) {
      void 0 === a && (a = 0);
      this.m_bodyA.SetAwake(!0);
      this.m_bodyB.SetAwake(!0);
      this.m_motorSpeed = a;
    };
    I.prototype.GetMotorSpeed = function () {
      return this.m_motorSpeed;
    };
    I.prototype.SetMaxMotorTorque = function (a) {
      void 0 === a && (a = 0);
      this.m_maxMotorTorque = a;
    };
    I.prototype.GetMotorTorque = function () {
      return this.m_maxMotorTorque;
    };
    I.prototype.b2RevoluteJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchor1.SetV(a.localAnchorA);
      this.m_localAnchor2.SetV(a.localAnchorB);
      this.m_referenceAngle = a.referenceAngle;
      this.m_impulse.SetZero();
      this.m_motorImpulse = 0;
      this.m_lowerAngle = a.lowerAngle;
      this.m_upperAngle = a.upperAngle;
      this.m_maxMotorTorque = a.maxMotorTorque;
      this.m_motorSpeed = a.motorSpeed;
      this.m_enableLimit = a.enableLimit;
      this.m_enableMotor = a.enableMotor;
      this.m_limitState = x.e_inactiveLimit;
    };
    I.prototype.InitVelocityConstraints = function (b) {
      var e = this.m_bodyA,
        d = this.m_bodyB;
      var f = e.m_xf.R;
      var g = this.m_localAnchor1.x - e.m_sweep.localCenter.x,
        h = this.m_localAnchor1.y - e.m_sweep.localCenter.y;
      var n = f.col1.x * g + f.col2.x * h;
      h = f.col1.y * g + f.col2.y * h;
      g = n;
      f = d.m_xf.R;
      var c = this.m_localAnchor2.x - d.m_sweep.localCenter.x,
        k = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
      n = f.col1.x * c + f.col2.x * k;
      k = f.col1.y * c + f.col2.y * k;
      c = n;
      f = e.m_invMass;
      n = d.m_invMass;
      var m = e.m_invI,
        q = d.m_invI;
      this.m_mass.col1.x = f + n + h * h * m + k * k * q;
      this.m_mass.col2.x = -h * g * m - k * c * q;
      this.m_mass.col3.x = -h * m - k * q;
      this.m_mass.col1.y = this.m_mass.col2.x;
      this.m_mass.col2.y = f + n + g * g * m + c * c * q;
      this.m_mass.col3.y = g * m + c * q;
      this.m_mass.col1.z = this.m_mass.col3.x;
      this.m_mass.col2.z = this.m_mass.col3.y;
      this.m_mass.col3.z = m + q;
      this.m_motorMass = 1 / (m + q);
      0 == this.m_enableMotor && (this.m_motorImpulse = 0);
      if (this.m_enableLimit) {
        var t = d.m_sweep.a - e.m_sweep.a - this.m_referenceAngle;
        p.Abs(this.m_upperAngle - this.m_lowerAngle) < 2 * a.b2_angularSlop ? this.m_limitState = x.e_equalLimits : t <= this.m_lowerAngle ? (this.m_limitState != x.e_atLowerLimit && (this.m_impulse.z = 0), this.m_limitState = x.e_atLowerLimit) : t >= this.m_upperAngle ? (this.m_limitState != x.e_atUpperLimit && (this.m_impulse.z = 0), this.m_limitState = x.e_atUpperLimit) : (this.m_limitState = x.e_inactiveLimit, this.m_impulse.z = 0);
      } else this.m_limitState = x.e_inactiveLimit;
      b.warmStarting ? (this.m_impulse.x *= b.dtRatio, this.m_impulse.y *= b.dtRatio, this.m_motorImpulse *= b.dtRatio, b = this.m_impulse.x, t = this.m_impulse.y, e.m_linearVelocity.x -= f * b, e.m_linearVelocity.y -= f * t, e.m_angularVelocity -= m * (g * t - h * b + this.m_motorImpulse + this.m_impulse.z), d.m_linearVelocity.x += n * b, d.m_linearVelocity.y += n * t, d.m_angularVelocity += q * (c * t - k * b + this.m_motorImpulse + this.m_impulse.z)) : (this.m_impulse.SetZero(), this.m_motorImpulse = 0);
    };
    I.prototype.SolveVelocityConstraints = function (a) {
      var b = this.m_bodyA,
        e = this.m_bodyB,
        d = b.m_linearVelocity,
        g = b.m_angularVelocity,
        h = e.m_linearVelocity,
        n = e.m_angularVelocity,
        c = b.m_invMass,
        k = e.m_invMass,
        m = b.m_invI,
        q = e.m_invI;
      if (this.m_enableMotor && this.m_limitState != x.e_equalLimits) {
        var t = this.m_motorMass * -(n - g - this.m_motorSpeed);
        var u = this.m_motorImpulse;
        a = a.dt * this.m_maxMotorTorque;
        this.m_motorImpulse = p.Clamp(this.m_motorImpulse + t, -a, a);
        t = this.m_motorImpulse - u;
        g -= m * t;
        n += q * t;
      }
      if (this.m_enableLimit && this.m_limitState != x.e_inactiveLimit) {
        var w = b.m_xf.R;
        t = this.m_localAnchor1.x - b.m_sweep.localCenter.x;
        u = this.m_localAnchor1.y - b.m_sweep.localCenter.y;
        var A = w.col1.x * t + w.col2.x * u;
        u = w.col1.y * t + w.col2.y * u;
        t = A;
        w = e.m_xf.R;
        a = this.m_localAnchor2.x - e.m_sweep.localCenter.x;
        var B = this.m_localAnchor2.y - e.m_sweep.localCenter.y;
        A = w.col1.x * a + w.col2.x * B;
        B = w.col1.y * a + w.col2.y * B;
        a = A;
        A = h.x + -n * B - d.x - -g * u;
        var C = h.y + n * a - d.y - g * t;
        this.m_mass.Solve33(this.impulse3, -A, -C, -(n - g));
        this.m_limitState == x.e_equalLimits ? this.m_impulse.Add(this.impulse3) : this.m_limitState == x.e_atLowerLimit ? (w = this.m_impulse.z + this.impulse3.z, 0 > w && (this.m_mass.Solve22(this.reduced, -A, -C), this.impulse3.x = this.reduced.x, this.impulse3.y = this.reduced.y, this.impulse3.z = -this.m_impulse.z, this.m_impulse.x += this.reduced.x, this.m_impulse.y += this.reduced.y, this.m_impulse.z = 0)) : this.m_limitState == x.e_atUpperLimit && (w = this.m_impulse.z + this.impulse3.z, 0 < w && (this.m_mass.Solve22(this.reduced, -A, -C), this.impulse3.x = this.reduced.x, this.impulse3.y = this.reduced.y, this.impulse3.z = -this.m_impulse.z, this.m_impulse.x += this.reduced.x, this.m_impulse.y += this.reduced.y, this.m_impulse.z = 0));
        d.x -= c * this.impulse3.x;
        d.y -= c * this.impulse3.y;
        g -= m * (t * this.impulse3.y - u * this.impulse3.x + this.impulse3.z);
        h.x += k * this.impulse3.x;
        h.y += k * this.impulse3.y;
        n += q * (a * this.impulse3.y - B * this.impulse3.x + this.impulse3.z);
      } else w = b.m_xf.R, t = this.m_localAnchor1.x - b.m_sweep.localCenter.x, u = this.m_localAnchor1.y - b.m_sweep.localCenter.y, A = w.col1.x * t + w.col2.x * u, u = w.col1.y * t + w.col2.y * u, t = A, w = e.m_xf.R, a = this.m_localAnchor2.x - e.m_sweep.localCenter.x, B = this.m_localAnchor2.y - e.m_sweep.localCenter.y, A = w.col1.x * a + w.col2.x * B, B = w.col1.y * a + w.col2.y * B, a = A, this.m_mass.Solve22(this.impulse2, -(h.x + -n * B - d.x - -g * u), -(h.y + n * a - d.y - g * t)), this.m_impulse.x += this.impulse2.x, this.m_impulse.y += this.impulse2.y, d.x -= c * this.impulse2.x, d.y -= c * this.impulse2.y, g -= m * (t * this.impulse2.y - u * this.impulse2.x), h.x += k * this.impulse2.x, h.y += k * this.impulse2.y, n += q * (a * this.impulse2.y - B * this.impulse2.x);
      b.m_linearVelocity.SetV(d);
      b.m_angularVelocity = g;
      e.m_linearVelocity.SetV(h);
      e.m_angularVelocity = n;
    };
    I.prototype.SolvePositionConstraints = function () {
      var b = this.m_bodyA,
        d = this.m_bodyB,
        g = 0;
      if (this.m_enableLimit && this.m_limitState != x.e_inactiveLimit) {
        var f = d.m_sweep.a - b.m_sweep.a - this.m_referenceAngle;
        var h = 0;
        this.m_limitState == x.e_equalLimits ? (f = p.Clamp(f - this.m_lowerAngle, -a.b2_maxAngularCorrection, a.b2_maxAngularCorrection), h = -this.m_motorMass * f, g = p.Abs(f)) : this.m_limitState == x.e_atLowerLimit ? (f -= this.m_lowerAngle, g = -f, f = p.Clamp(f + a.b2_angularSlop, -a.b2_maxAngularCorrection, 0), h = -this.m_motorMass * f) : this.m_limitState == x.e_atUpperLimit && (g = f -= this.m_upperAngle, f = p.Clamp(f - a.b2_angularSlop, 0, a.b2_maxAngularCorrection), h = -this.m_motorMass * f);
        b.m_sweep.a -= b.m_invI * h;
        d.m_sweep.a += d.m_invI * h;
        b.SynchronizeTransform();
        d.SynchronizeTransform();
      }
      var n = b.m_xf.R;
      h = this.m_localAnchor1.x - b.m_sweep.localCenter.x;
      f = this.m_localAnchor1.y - b.m_sweep.localCenter.y;
      var m = n.col1.x * h + n.col2.x * f;
      f = n.col1.y * h + n.col2.y * f;
      h = m;
      n = d.m_xf.R;
      var c = this.m_localAnchor2.x - d.m_sweep.localCenter.x,
        k = this.m_localAnchor2.y - d.m_sweep.localCenter.y;
      m = n.col1.x * c + n.col2.x * k;
      k = n.col1.y * c + n.col2.y * k;
      c = m;
      var v = d.m_sweep.c.x + c - b.m_sweep.c.x - h;
      var q = d.m_sweep.c.y + k - b.m_sweep.c.y - f;
      var t = v * v + q * q;
      n = Math.sqrt(t);
      m = b.m_invMass;
      var u = d.m_invMass,
        w = b.m_invI,
        A = d.m_invI,
        B = 10 * a.b2_linearSlop;
      t > B * B && (t = 1 / (m + u), v = t * -v, q = t * -q, b.m_sweep.c.x -= .5 * m * v, b.m_sweep.c.y -= .5 * m * q, d.m_sweep.c.x += .5 * u * v, d.m_sweep.c.y += .5 * u * q, v = d.m_sweep.c.x + c - b.m_sweep.c.x - h, q = d.m_sweep.c.y + k - b.m_sweep.c.y - f);
      this.K1.col1.x = m + u;
      this.K1.col2.x = 0;
      this.K1.col1.y = 0;
      this.K1.col2.y = m + u;
      this.K2.col1.x = w * f * f;
      this.K2.col2.x = -w * h * f;
      this.K2.col1.y = -w * h * f;
      this.K2.col2.y = w * h * h;
      this.K3.col1.x = A * k * k;
      this.K3.col2.x = -A * c * k;
      this.K3.col1.y = -A * c * k;
      this.K3.col2.y = A * c * c;
      this.K.SetM(this.K1);
      this.K.AddM(this.K2);
      this.K.AddM(this.K3);
      this.K.Solve(I.tImpulse, -v, -q);
      v = I.tImpulse.x;
      q = I.tImpulse.y;
      b.m_sweep.c.x -= b.m_invMass * v;
      b.m_sweep.c.y -= b.m_invMass * q;
      b.m_sweep.a -= b.m_invI * (h * q - f * v);
      d.m_sweep.c.x += d.m_invMass * v;
      d.m_sweep.c.y += d.m_invMass * q;
      d.m_sweep.a += d.m_invI * (c * q - k * v);
      b.SynchronizeTransform();
      d.SynchronizeTransform();
      return n <= a.b2_linearSlop && g <= a.b2_angularSlop;
    };
    l.postDefs.push(function () {
      l.Dynamics.Joints.b2RevoluteJoint.tImpulse = new h();
    });
    l.inherit(L, l.Dynamics.Joints.b2JointDef);
    L.prototype.__super = l.Dynamics.Joints.b2JointDef.prototype;
    L.b2RevoluteJointDef = function () {
      l.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new h();
      this.localAnchorB = new h();
    };
    L.prototype.b2RevoluteJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_revoluteJoint;
      this.localAnchorA.Set(0, 0);
      this.localAnchorB.Set(0, 0);
      this.motorSpeed = this.maxMotorTorque = this.upperAngle = this.lowerAngle = this.referenceAngle = 0;
      this.enableMotor = this.enableLimit = !1;
    };
    L.prototype.Initialize = function (a, b, d) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA = this.bodyA.GetLocalPoint(d);
      this.localAnchorB = this.bodyB.GetLocalPoint(d);
      this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle();
    };
    l.inherit(W, l.Dynamics.Joints.b2Joint);
    W.prototype.__super = l.Dynamics.Joints.b2Joint.prototype;
    W.b2WeldJoint = function () {
      l.Dynamics.Joints.b2Joint.b2Joint.apply(this, arguments);
      this.m_localAnchorA = new h();
      this.m_localAnchorB = new h();
      this.m_impulse = new g();
      this.m_mass = new n();
    };
    W.prototype.GetAnchorA = function () {
      return this.m_bodyA.GetWorldPoint(this.m_localAnchorA);
    };
    W.prototype.GetAnchorB = function () {
      return this.m_bodyB.GetWorldPoint(this.m_localAnchorB);
    };
    W.prototype.GetReactionForce = function (a) {
      void 0 === a && (a = 0);
      return new h(a * this.m_impulse.x, a * this.m_impulse.y);
    };
    W.prototype.GetReactionTorque = function (a) {
      void 0 === a && (a = 0);
      return a * this.m_impulse.z;
    };
    W.prototype.b2WeldJoint = function (a) {
      this.__super.b2Joint.call(this, a);
      this.m_localAnchorA.SetV(a.localAnchorA);
      this.m_localAnchorB.SetV(a.localAnchorB);
      this.m_referenceAngle = a.referenceAngle;
      this.m_impulse.SetZero();
      this.m_mass = new n();
    };
    W.prototype.InitVelocityConstraints = function (a) {
      var b = this.m_bodyA,
        e = this.m_bodyB;
      var d = b.m_xf.R;
      var g = this.m_localAnchorA.x - b.m_sweep.localCenter.x,
        h = this.m_localAnchorA.y - b.m_sweep.localCenter.y;
      var n = d.col1.x * g + d.col2.x * h;
      h = d.col1.y * g + d.col2.y * h;
      g = n;
      d = e.m_xf.R;
      var c = this.m_localAnchorB.x - e.m_sweep.localCenter.x,
        k = this.m_localAnchorB.y - e.m_sweep.localCenter.y;
      n = d.col1.x * c + d.col2.x * k;
      k = d.col1.y * c + d.col2.y * k;
      c = n;
      d = b.m_invMass;
      n = e.m_invMass;
      var m = b.m_invI,
        p = e.m_invI;
      this.m_mass.col1.x = d + n + h * h * m + k * k * p;
      this.m_mass.col2.x = -h * g * m - k * c * p;
      this.m_mass.col3.x = -h * m - k * p;
      this.m_mass.col1.y = this.m_mass.col2.x;
      this.m_mass.col2.y = d + n + g * g * m + c * c * p;
      this.m_mass.col3.y = g * m + c * p;
      this.m_mass.col1.z = this.m_mass.col3.x;
      this.m_mass.col2.z = this.m_mass.col3.y;
      this.m_mass.col3.z = m + p;
      a.warmStarting ? (this.m_impulse.x *= a.dtRatio, this.m_impulse.y *= a.dtRatio, this.m_impulse.z *= a.dtRatio, b.m_linearVelocity.x -= d * this.m_impulse.x, b.m_linearVelocity.y -= d * this.m_impulse.y, b.m_angularVelocity -= m * (g * this.m_impulse.y - h * this.m_impulse.x + this.m_impulse.z), e.m_linearVelocity.x += n * this.m_impulse.x, e.m_linearVelocity.y += n * this.m_impulse.y, e.m_angularVelocity += p * (c * this.m_impulse.y - k * this.m_impulse.x + this.m_impulse.z)) : this.m_impulse.SetZero();
    };
    W.prototype.SolveVelocityConstraints = function () {
      var a = this.m_bodyA,
        b = this.m_bodyB,
        d = a.m_linearVelocity,
        f = a.m_angularVelocity,
        h = b.m_linearVelocity,
        n = b.m_angularVelocity,
        m = a.m_invMass,
        c = b.m_invMass,
        k = a.m_invI,
        p = b.m_invI;
      var q = a.m_xf.R;
      var t = this.m_localAnchorA.x - a.m_sweep.localCenter.x,
        u = this.m_localAnchorA.y - a.m_sweep.localCenter.y;
      var w = q.col1.x * t + q.col2.x * u;
      u = q.col1.y * t + q.col2.y * u;
      t = w;
      q = b.m_xf.R;
      var x = this.m_localAnchorB.x - b.m_sweep.localCenter.x,
        A = this.m_localAnchorB.y - b.m_sweep.localCenter.y;
      w = q.col1.x * x + q.col2.x * A;
      A = q.col1.y * x + q.col2.y * A;
      x = w;
      q = h.x - n * A - d.x + f * u;
      w = h.y + n * x - d.y - f * t;
      var B = n - f,
        C = new g();
      this.m_mass.Solve33(C, -q, -w, -B);
      this.m_impulse.Add(C);
      d.x -= m * C.x;
      d.y -= m * C.y;
      f -= k * (t * C.y - u * C.x + C.z);
      h.x += c * C.x;
      h.y += c * C.y;
      n += p * (x * C.y - A * C.x + C.z);
      a.m_angularVelocity = f;
      b.m_angularVelocity = n;
    };
    W.prototype.SolvePositionConstraints = function () {
      var b = this.m_bodyA,
        d = this.m_bodyB;
      var h = b.m_xf.R;
      var f = this.m_localAnchorA.x - b.m_sweep.localCenter.x,
        n = this.m_localAnchorA.y - b.m_sweep.localCenter.y;
      var m = h.col1.x * f + h.col2.x * n;
      n = h.col1.y * f + h.col2.y * n;
      f = m;
      h = d.m_xf.R;
      var u = this.m_localAnchorB.x - d.m_sweep.localCenter.x,
        c = this.m_localAnchorB.y - d.m_sweep.localCenter.y;
      m = h.col1.x * u + h.col2.x * c;
      c = h.col1.y * u + h.col2.y * c;
      u = m;
      h = b.m_invMass;
      m = d.m_invMass;
      var k = b.m_invI,
        v = d.m_invI,
        q = d.m_sweep.c.x + u - b.m_sweep.c.x - f,
        t = d.m_sweep.c.y + c - b.m_sweep.c.y - n,
        w = d.m_sweep.a - b.m_sweep.a - this.m_referenceAngle,
        x = 10 * a.b2_linearSlop,
        A = Math.sqrt(q * q + t * t),
        B = p.Abs(w);
      A > x && (k *= 1, v *= 1);
      this.m_mass.col1.x = h + m + n * n * k + c * c * v;
      this.m_mass.col2.x = -n * f * k - c * u * v;
      this.m_mass.col3.x = -n * k - c * v;
      this.m_mass.col1.y = this.m_mass.col2.x;
      this.m_mass.col2.y = h + m + f * f * k + u * u * v;
      this.m_mass.col3.y = f * k + u * v;
      this.m_mass.col1.z = this.m_mass.col3.x;
      this.m_mass.col2.z = this.m_mass.col3.y;
      this.m_mass.col3.z = k + v;
      x = new g();
      this.m_mass.Solve33(x, -q, -t, -w);
      b.m_sweep.c.x -= h * x.x;
      b.m_sweep.c.y -= h * x.y;
      b.m_sweep.a -= k * (f * x.y - n * x.x + x.z);
      d.m_sweep.c.x += m * x.x;
      d.m_sweep.c.y += m * x.y;
      d.m_sweep.a += v * (u * x.y - c * x.x + x.z);
      b.SynchronizeTransform();
      d.SynchronizeTransform();
      return A <= a.b2_linearSlop && B <= a.b2_angularSlop;
    };
    l.inherit(R, l.Dynamics.Joints.b2JointDef);
    R.prototype.__super = l.Dynamics.Joints.b2JointDef.prototype;
    R.b2WeldJointDef = function () {
      l.Dynamics.Joints.b2JointDef.b2JointDef.apply(this, arguments);
      this.localAnchorA = new h();
      this.localAnchorB = new h();
    };
    R.prototype.b2WeldJointDef = function () {
      this.__super.b2JointDef.call(this);
      this.type = x.e_weldJoint;
      this.referenceAngle = 0;
    };
    R.prototype.Initialize = function (a, b, d) {
      this.bodyA = a;
      this.bodyB = b;
      this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
      this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
      this.referenceAngle = this.bodyB.GetAngle() - this.bodyA.GetAngle();
    };
  })();
  (function () {
    var a = l.Dynamics.b2DebugDraw;
    a.b2DebugDraw = function () {
      this.m_xformScale = this.m_fillAlpha = this.m_alpha = this.m_lineThickness = this.m_drawScale = 1;
      var a = this;
      this.m_sprite = {
        graphics: {
          clear: function () {
            a.m_ctx.clearRect(0, 0, a.m_ctx.canvas.width, a.m_ctx.canvas.height);
          }
        }
      };
    };
    a.prototype._color = function (a, n) {
      return "rgba(" + ((a & 16711680) >> 16) + "," + ((a & 65280) >> 8) + "," + (a & 255) + "," + n + ")";
    };
    a.prototype.b2DebugDraw = function () {
      this.m_drawFlags = 0;
    };
    a.prototype.SetFlags = function (a) {
      void 0 === a && (a = 0);
      this.m_drawFlags = a;
    };
    a.prototype.GetFlags = function () {
      return this.m_drawFlags;
    };
    a.prototype.AppendFlags = function (a) {
      void 0 === a && (a = 0);
      this.m_drawFlags |= a;
    };
    a.prototype.ClearFlags = function (a) {
      void 0 === a && (a = 0);
      this.m_drawFlags &= ~a;
    };
    a.prototype.SetSprite = function (a) {
      this.m_ctx = a;
    };
    a.prototype.GetSprite = function () {
      return this.m_ctx;
    };
    a.prototype.SetDrawScale = function (a) {
      void 0 === a && (a = 0);
      this.m_drawScale = a;
    };
    a.prototype.GetDrawScale = function () {
      return this.m_drawScale;
    };
    a.prototype.SetLineThickness = function (a) {
      void 0 === a && (a = 0);
      this.m_lineThickness = a;
      this.m_ctx.strokeWidth = a;
    };
    a.prototype.GetLineThickness = function () {
      return this.m_lineThickness;
    };
    a.prototype.SetAlpha = function (a) {
      void 0 === a && (a = 0);
      this.m_alpha = a;
    };
    a.prototype.GetAlpha = function () {
      return this.m_alpha;
    };
    a.prototype.SetFillAlpha = function (a) {
      void 0 === a && (a = 0);
      this.m_fillAlpha = a;
    };
    a.prototype.GetFillAlpha = function () {
      return this.m_fillAlpha;
    };
    a.prototype.SetXFormScale = function (a) {
      void 0 === a && (a = 0);
      this.m_xformScale = a;
    };
    a.prototype.GetXFormScale = function () {
      return this.m_xformScale;
    };
    a.prototype.DrawPolygon = function (a, n, p) {
      if (n) {
        var b = this.m_ctx,
          g = this.m_drawScale;
        b.beginPath();
        b.strokeStyle = this._color(p.color, this.m_alpha);
        b.moveTo(a[0].x * g, a[0].y * g);
        for (p = 1; p < n; p++) b.lineTo(a[p].x * g, a[p].y * g);
        b.lineTo(a[0].x * g, a[0].y * g);
        b.closePath();
        b.stroke();
      }
    };
    a.prototype.DrawSolidPolygon = function (a, n, p) {
      if (n) {
        var b = this.m_ctx,
          g = this.m_drawScale;
        b.beginPath();
        b.strokeStyle = this._color(p.color, this.m_alpha);
        b.fillStyle = this._color(p.color, this.m_fillAlpha);
        b.moveTo(a[0].x * g, a[0].y * g);
        for (p = 1; p < n; p++) b.lineTo(a[p].x * g, a[p].y * g);
        b.lineTo(a[0].x * g, a[0].y * g);
        b.closePath();
        b.fill();
        b.stroke();
      }
    };
    a.prototype.DrawCircle = function (a, n, p) {
      if (n) {
        var b = this.m_ctx,
          g = this.m_drawScale;
        b.beginPath();
        b.strokeStyle = this._color(p.color, this.m_alpha);
        b.arc(a.x * g, a.y * g, n * g, 0, 2 * Math.PI, !0);
        b.closePath();
        b.stroke();
      }
    };
    a.prototype.DrawSolidCircle = function (a, n, p, h) {
      if (n) {
        var b = this.m_ctx,
          u = this.m_drawScale,
          m = a.x * u,
          w = a.y * u;
        b.moveTo(0, 0);
        b.beginPath();
        b.strokeStyle = this._color(h.color, this.m_alpha);
        b.fillStyle = this._color(h.color, this.m_fillAlpha);
        b.arc(m, w, n * u, 0, 2 * Math.PI, !0);
        b.moveTo(m, w);
        b.lineTo((a.x + p.x * n) * u, (a.y + p.y * n) * u);
        b.closePath();
        b.fill();
        b.stroke();
      }
    };
    a.prototype.DrawSegment = function (a, n, p) {
      var b = this.m_ctx,
        g = this.m_drawScale;
      b.strokeStyle = this._color(p.color, this.m_alpha);
      b.beginPath();
      b.moveTo(a.x * g, a.y * g);
      b.lineTo(n.x * g, n.y * g);
      b.closePath();
      b.stroke();
    };
    a.prototype.DrawTransform = function (a) {
      var b = this.m_ctx,
        p = this.m_drawScale;
      b.beginPath();
      b.strokeStyle = this._color(16711680, this.m_alpha);
      b.moveTo(a.position.x * p, a.position.y * p);
      b.lineTo((a.position.x + this.m_xformScale * a.R.col1.x) * p, (a.position.y + this.m_xformScale * a.R.col1.y) * p);
      b.strokeStyle = this._color(65280, this.m_alpha);
      b.moveTo(a.position.x * p, a.position.y * p);
      b.lineTo((a.position.x + this.m_xformScale * a.R.col2.x) * p, (a.position.y + this.m_xformScale * a.R.col2.y) * p);
      b.closePath();
      b.stroke();
    };
  })();
  var aa;
  for (aa = 0; aa < l.postDefs.length; ++aa) l.postDefs[aa]();
  delete l.postDefs;
  var U = {};
  U.Vec2 = l.Common.Math.b2Vec2;
  U.Transform = l.Common.Math.b2Transform;
  U.Math = l.Common.Math.b2Math;
  U.BodyDef = l.Dynamics.b2BodyDef;
  U.Body = l.Dynamics.b2Body;
  U.FixtureDef = l.Dynamics.b2FixtureDef;
  U.Fixture = l.Dynamics.b2Fixture;
  U.World = l.Dynamics.b2World;
  U.MassData = l.Collision.Shapes.b2MassData;
  U.PolygonShape = l.Collision.Shapes.b2PolygonShape;
  U.CircleShape = l.Collision.Shapes.b2CircleShape;
  U.DebugDraw = l.Dynamics.b2DebugDraw;
  var X = {
      shared: {}
    },
    Y = {
      waiting: [],
      reset: function () {
        Y.waiting = [];
      },
      after: function (a, b) {
        Y.waiting.push({
          remaining: a,
          callback: b
        });
      },
      step: function (a, b, n) {
        Y.waiting.push({
          total: a,
          remaining: a,
          callback: n,
          step: b
        });
      },
      stepReverse: function (a, b, n) {
        Y.waiting.push({
          total: a,
          remaining: a,
          callback: n,
          step: b,
          reverse: !0
        });
      },
      onFrame: function (a) {
        for (let b = 0, n; n = Y.waiting[b]; b++) {
          n.remaining -= a;
          0 > n.remaining && (n.remaining = 0);
          if (n.step) {
            let a = n.remaining / n.total;
            n.reverse || (a = 1 - a);
            n.step(a);
          }
          0 >= n.remaining && (n.callback(), Y.waiting.splice(b--, 1));
        }
      }
    };
  X.shared.Coordinator = Y;
  X.shared.Gameover = class {
    constructor(a, b = !1) {
      this.game = a;
      this._hasPlayExtra = "boolean" === typeof b && b;
    }
    show(a, b) {
      window.santaApp.fire("game-stop", {
        score: a || this.game && this.game.scoreboard && this.game.scoreboard.score || 0,
        level: b || 0,
        hasPlayExtra: this._hasPlayExtra
      });
    }
  };
  X.shared.utils = function () {
    class a {
      constructor(a) {
        this.value = a;
      }
      change(a) {
        const b = this.value !== a;
        this.value = a;
        return b;
      }
      moveToTarget(a, n) {
        let b = +this.value;
        if (this.value !== b) throw new TypeError("SmartValue does not contain a number");
        b < a ? b = Math.min(a, b + n) : b > a && (b = Math.max(a, b - n));
        this.value = b;
        return this;
      }
    }
    return {
      animWithClass: function (a, n, p) {
        a.length || (a = [a]);
        a = Array.prototype.slice.call(a);
        a.forEach(a => {
          a.classList.add(n);
          const b = () => {
            a.classList.remove(n);
            a.removeEventListener("animationend", b);
            a.removeEventListener("transitionend", b);
            p && (p(), p = null);
          };
          a.addEventListener("animationend", b);
          a.addEventListener("transitionend", b);
        });
      },
      unwrapElement: function (a) {
        return a instanceof Node ? a : a[0] || null;
      },
      computedTransform: function (a) {
        const b = window.getComputedStyle(a);
        let p;
        ["", "-webkit-", "-moz-", "-ms-", "-o-"].some(a => {
          a = b.getPropertyValue(a + "transform");
          if (!a) return !1;
          p = a;
          return !0;
        });
        if ("none" === p) return {
          x: 0,
          y: 0,
          rotate: 0
        };
        let h;
        try {
          h = p.split("(")[1].split(")")[0].split(",").map(a => +a);
        } catch (g) {
          throw new TypeError("Couldn't split transform, expected matrix(...)");
        }
        return {
          x: h[4],
          y: h[5],
          rotate: 180 / Math.PI * Math.atan2(h[1], h[0])
        };
      },
      onWebAnimationFinished: function (a, n) {
        const b = a.finished;
        b && b.then ? b.then(n) : a.addEventListener("finish", n, !1);
      },
      playerFinished: function (a) {
        return !a || "finished" === a.playState;
      },
      get touchEnabled() {
        return "standalone" in navigator || window.matchMedia("(pointer: coarse)").matches ? !0 : window.matchMedia("(pointer: fine)").matches ? !1 : "ontouchstart" in window || window.DocumentTouch && document instanceof window.DocumentTouch;
      },
      SmartValue: a
    };
  }();
  X.shared.LevelUp = ba;
  function ba(a, b, n) {
    this.bgElem = $(b);
    this.numberElem = $(n);
    this.onResizeBound_ = this.onResize_.bind(this);
    $(window).on("resize", this.onResizeBound_);
    this.onResize_();
  }
  ba.prototype.dispose = function () {
    $(window).off("resize", this.onResizeBound_);
  };
  ba.prototype.onResize_ = function () {
    var a = window.innerWidth,
      b = window.innerHeight;
    this.bgBorderWidth = a;
    this.bgElem.css({
      width: 2 * a,
      height: 2 * a,
      left: -.5 * a,
      top: -(a - b / 2)
    });
  };
  ba.prototype.numberHidden_ = function () {
    this.numberElem.removeClass("show hide");
    this.bgElem.removeClass("is-visible");
  };
  ba.prototype.numberShown_ = function () {
    ca(this.numberElem, "transitionend", .5, this.numberHidden_.bind(this));
    this.numberElem.addClass("hide");
    this.bgElem.css("border-width", 0);
    window.santaApp.fire("sound-trigger", "level_transition_open");
  };
  ba.prototype.show = function (a, b) {
    this.bgElem.addClass("is-visible");
    ca(this.bgElem, "transitionend", 1, b);
    this.bgElem.css("border-width", this.bgBorderWidth);
    ca(this.numberElem, "animationend", 1.5, this.numberShown_.bind(this));
    this.numberElem.text("" + a).addClass("show");
    window.santaApp.fire("sound-trigger", "level_transition_close");
  };
  function ca(a, b, n, p) {
    function h() {
      g || (g = !0, a.removeEventListener(b, h), p && p());
    }
    a = X.shared.utils.unwrapElement(a);
    var g = !1;
    a.addEventListener(b, h);
    window.setTimeout(h, 1E3 * n);
  }
  X.shared.pools = function () {
    const a = [];
    return {
      mixin(b, n) {
        function p(a) {
          n.fixed || 0 !== b.pool_.length || b.pool(a);
        }
        function h(a, b) {
          a && a.onInit.apply(a, Array.prototype.slice.call(b, 1));
          return a || null;
        }
        n = n || {};
        b.pool_ = [];
        a.push(b);
        b.pop = function (a) {
          p(a);
          const g = b.pool_.shift();
          return h(g, arguments);
        };
        b.popRandom = function (a) {
          p(a);
          const g = Math.floor(Math.random() * b.pool_.length),
            n = b.pool_[g],
            w = b.pool_.pop();
          w && n !== w && (b.pool_[g] = w);
          return h(n, arguments);
        };
        b.pool = function (a) {
          a = new b(a);
          b.pool_.push(a);
        };
        b.push = function (a) {
          if (a.onDispose) a.onDispose();
          b.pool_.push(a);
        };
        b.prototype.remove = function () {
          b.push(this);
        };
        b.prototype.onInit = b.prototype.onInit || function () {};
        b.prototype.onDispose = b.prototype.onDispose || function () {};
      },
      empty() {
        for (let b = 0; b < a.length; b++) a[b].pool_ = [];
      }
    };
  }();
  X.shared.pools.PoolType = function () {};
  X.shared.pools.PoolType.onInit = function () {};
  X.shared.pools.PoolType.onDispose = function () {};
  X.shared.pools.PoolType.remove = function () {};
  X.Constants = {
    INITIAL_COUNTDOWN: 40,
    TIME_PER_LEVEL: 20,
    LESS_TIME_PER_CYCLE: 5,
    COUNTDOWN_TRACK_LENGTH: 60,
    COUNTDOWN_TRACK_MAX_X: 150,
    COUNTDOWN_FLASH: 10,
    SPAWNER_VELOCITY: 300,
    SPHERE_RADIUS: 19,
    SPHERE_RESPAWN_TIMER: 3.5,
    MAX_ANGLE: 9,
    ANGULAR_ACCELERATION: 360,
    MAX_ANGULAR_VELOCITY: 50,
    GEAR_SPEED: 3,
    GRAVITY: 300,
    PHYSICS_SCALE: .01,
    MIN_PHYSICS_FPS: .02,
    TUTORIAL_ARROW_TIMEOUT: 5E3,
    LEVELS: [{
      board: "easy",
      balls: [{
        x: -200
      }]
    }, {
      board: "easy",
      balls: [{
        x: -200
      }, {
        x: -250
      }]
    }, {
      board: "easy",
      balls: [{
        x: 100
      }, {
        x: 50
      }, {
        x: 0
      }, {
        x: -50
      }, {
        x: -100
      }, {
        x: -150
      }, {
        x: -200
      }, {
        x: -250
      }, {
        x: -300
      }]
    }, {
      board: "board2",
      balls: [{
        x: -250
      }, {
        x: 250
      }]
    }, {
      board: "board2",
      balls: [{
        x: 250
      }, {
        x: -250
      }, {
        x: 250
      }]
    }, {
      board: "board3",
      balls: [{
        x: -250
      }, {
        x: 150
      }]
    }, {
      board: "slideTight",
      balls: [{
        x: -250
      }]
    }, {
      board: "board4",
      balls: [{
        x: -250
      }, {
        x: -200
      }, {
        x: -150
      }]
    }, {
      board: "board4",
      balls: [{
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }]
    }, {
      board: "board4",
      balls: [{
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: -200
      }, {
        x: -250
      }]
    }, {
      board: "board5",
      balls: [{
        x: -270
      }, {
        x: -270
      }, {
        x: -270
      }]
    }, {
      board: "board6",
      balls: [{
        x: -270
      }, {
        x: 250
      }, {
        x: 290
      }, {
        x: -270
      }]
    }, {
      board: "board7",
      balls: [{
        x: 0
      }]
    }, {
      board: "board7",
      balls: [{
        x: -340
      }, {
        x: -100
      }, {
        x: 0
      }, {
        x: 170
      }, {
        x: 300
      }, {
        x: 300
      }]
    }, {
      board: "board8",
      balls: [{
        x: 300
      }, {
        x: 100
      }, {
        x: 50
      }, {
        x: -250
      }]
    }, {
      board: "board10",
      balls: [{
        x: -230
      }, {
        x: -270
      }]
    }, {
      board: "board10",
      balls: [{
        x: -230
      }, {
        x: -270
      }, {
        x: 250
      }, {
        x: 250
      }, {
        x: 250
      }]
    }],
    BOARDS: {
      easy: {
        sticks: [[-125, -124, 500, 0, !1], [125, 40, 500, 0, !0], [-220, 166, 300, 12, !1]]
      },
      board2: {
        sticks: [[-260, -132, 250, 6, !1], [228, -132, 300, 0, !0], [-24, -28, 356, 180, !0], [253, 65, 280, 186, !0], [-226, 156, 300, 0, !1]]
      },
      board3: {
        sticks: [[-278, -127, 200, 12, !1], [140, -85, 215, 0, !1], [-125, -4, 195, 0, !0], [310, 38, 190, 8, !0], [-250, 100, 300, 180, !0], [217, 134, 300, 180, !1]]
      },
      board4: {
        sticks: [[-215, -153, 284, 0, !1], [239, -177, 340, 175, !1], [-29, -90, 310, 180, !1], [-285, -20, 260, 8, !1], [222, 24, 150, 170, !1], [-128, 80, 275, 0, !0], [-250, 160, 350, 180, !0], [250, 195, 310, 0, !0]]
      },
      board5: {
        sticks: [[-128, -144, 525, 177, !0], [144, -62, 494, 180, !1], [-255, -6, 320, 0, !1], [-30, 90, 440, 177, !0], [225, 167, 340, 180, !0]]
      },
      board6: {
        // Keep the right hook in place and leave more clearance on the left.
        sticks: [[-227, -148, 285, 4, !1], [280, -183, 252, 180, !1], [113, -73, 430, 0, !0], [-197, -6, 190, 180, !1], [-96, 96, 624, 180, !0], [227, 164, 360, 170, !1]]
      },
      board7: {
        sticks: [[-72, -193, 383, 180, !1], [-10, -80, 498, 0, !1], [-223, -15, 356, 180, !1], [306, -2, 180, 170, !1], [32, 100, 554, 0, !0], [-238, 176, 360, 170, !0]]
      },
      board8: {
        sticks: [[300, -175, 226, 180, !1], [-286, -90, 250, 8, !1], [96, -83, 306, 180, !1], [-128, 38, 210, 0, !0], [-240, 138, 326, 180, !0], [308, 58, 200, 0, !0], [193, 142, 244, 166, !1]]
      },
      board9: {
        sticks: [[-216, -168, 296, 180, !0], [238, -168, 320, 172, !1], [-44, -54, 308, 180, !1], [0, 67, 400, 0, !1], [-230, 138, 300, 190, !1], [240, 170, 300, 0, !0]]
      },
      board10: {
        sticks: [[-288, -146, 180, 0, !1], [208, -142, 400, 6, !0], [50, -48, 460, 190, !1], [252, 124, 334, 180, !0]]
      },
      board11: {
        sticks: [[-288, -146, 180, 0, !1], [208, -142, 400, 6, !0], [50, -48, 460, 190, !1], [-256, -16, 300, 180, !1], [-124, 96, 298, 0, !0], [-224, 162, 332, 180, !1], [252, 124, 334, 180, !0]]
      },
      slideTight: {
        sticks: [[-250, -100, 300, 0, !1], [0, 0, 450, 163, !1], [220, 150, 350, 163, !1]]
      }
    }
  };
  var Z = X.Constants;
  X.shared.Scoreboard = Pa;
  function nb(a, b) {
    a = Z ? Z[a] : void 0;
    return +a === a ? a : b;
  }
  function Pa(a, b, n) {
    this.game = a;
    this.initialCountdown_ = nb("INITIAL_COUNTDOWN", 60);
    this.levels = n || 0;
    this.score = this.level = 0;
    this.countdown = this.initialCountdown_;
    this.losing = !1;
    this.lastSeconds = NaN;
    this.announceTimeout_ = 0;
  }
  Pa.prototype.reset = function () {
    this.restart();
    this.score = this.level = 0;
  };
  Pa.prototype.restart = function () {
    this.lastSeconds = NaN;
    this.countdown = this.initialCountdown_;
    this.losing = !1;
    this.announce_();
  };
  Pa.prototype.onFrame = function (a) {
    this.countdown -= a;
    const b = Math.ceil(this.countdown);
    b !== this.lastSeconds && (this.lastSeconds = b, 0 < a && (0 > this.countdown && (this.countdown = 0, this.game.gameover()), a = nb("COUNTDOWN_FLASH", 10), a = b <= a && 0 !== b, this.losing !== a && (this.losing = a, 0 < b && window.santaApp.fire("sound-trigger", a ? "game_hurry_up" : "game_hurry_up_end"))), this.announce_());
  };
  Pa.prototype.addScore = function (a) {
    a && (this.score += a, this.announce_());
  };
  Pa.prototype.setLevel = function (a) {
    this.level !== a && (this.level = a, this.announce_());
  };
  Pa.prototype.addTime = function (a) {
    a && (this.countdown += a, this.announce_());
  };
  Pa.prototype.announce_ = function () {
    window.clearTimeout(this.announceTimeout_);
    this.announceTimeout_ = window.setTimeout(() => {
      window.santaApp.fire("game-score", {
        score: this.score,
        level: this.level + 1,
        maxLevel: this.levels,
        time: this.lastSeconds || this.countdown
      });
    }, 1);
  };
  function ob(a) {
    "string" === typeof a && (a = a.split(/\s+/g));
    return a.filter(Boolean);
  }
  X.shared.Tutorial = class {
    constructor(a) {
      this._tutorials = ob(a);
      this._dismissed = new Set();
    }
    start() {
      window.santaApp.fire("tutorial-queue", this._tutorials);
    }
    off(a, ...b) {
      a = ob(a).concat(b).filter(a => {
        if (this._dismissed.has(a)) return !1;
        this._dismissed.add(a);
        return !0;
      });
      a.length && window.santaApp.fire("tutorial-dismiss", a);
    }
    dispose() {}
  };
  X.Platform = function (a) {
    this.board = a;
    this.elem = $('<div class="platform"></div>');
    this.caneElem = $('<div class="platform-cane"><div class="platform-cane-hook"></div></div>').appendTo(this.elem);
    this.shadowElem = $('<div class="platform-shadow"><div class="platform-shadow-hook"></div></div>').appendTo(this.elem);
  };
  X.shared.pools.mixin(X.Platform);
  X.Platform.prototype.onInit = function (a, b, n, p, h) {
    this.createStick2(a, b, n, p, h);
    h = h ? -1 : 1;
    this.caneElem.css("transform", "scaleX(" + h + ") rotate(" + p + "deg)");
    this.shadowElem.css("transform", "translate(2px, 8px) scaleX(" + h + ") rotate(" + p + "deg)");
    this.elem.css({
      transform: "translate(" + (a - n / 2) + "px, " + b + "px)",
      width: n
    }).appendTo(this.board.elem);
  };
  X.Platform.prototype.onDispose = function () {
    this.elem.remove();
  };
  X.Platform.prototype.createStick2 = function (a, b, n, p, h) {
    var g = X.Constants.PHYSICS_SCALE,
      u = 1 / 180 * Math.PI,
      m = 8 * g,
      w = 35 * g,
      O = 90 < p && 270 > p;
    a *= g;
    b *= g;
    n *= g;
    p *= u;
    h && (p *= -1);
    u = new U.Transform();
    u.position = new U.Vec2(a, b);
    u.R.Set(h ? -p : p);
    h && (u.R.col1.x *= -1, u.R.col2.x *= -1);
    b = new U.Vec2(0, 0);
    h = n / 2;
    O && (a = w / 2, b.x += a, h -= a);
    b = U.Math.MulX(u, b);
    a = new U.PolygonShape();
    a.SetAsOrientedBox(h, m, b, p);
    this.board.boardBody.CreateFixture2(a).SetUserData("cone");
    O ? (p = new U.Vec2(-n / 2 + w, -w + m), p = U.Math.MulX(u, p), a = new U.CircleShape(w), a.SetLocalPosition(p)) : (O = new U.Vec2(-n / 2 + m, -w), O = U.Math.MulX(u, O), a.SetAsOrientedBox(m, w - m, O, p), this.board.boardBody.CreateFixture2(a).SetUserData("cone"), n = new U.Vec2(-n / 2 + 2 * m + w / 2, 2 * -w + 2 * m - g), n = U.Math.MulX(u, n), a.SetAsOrientedBox(w / 2, m, n, p));
    this.board.boardBody.CreateFixture2(a).SetUserData("cone");
  };
  X.Board = function (a, b) {
    this.game = a;
    this.elem = b;
    this.bigGearLeft = this.game.elem.find(".gearBig--left");
    this.smallGearLeft = this.game.elem.find(".gearSmall--left");
    this.bigGearRight = this.game.elem.find(".gearBig--right");
    this.smallGearRight = this.game.elem.find(".gearSmall--right");
    this.isRotating = !1;
    this.angle = 0;
    this.currentBoard = null;
    this.platforms = [];
    this.boardBody = null;
    for (a = 0; 10 > a; a++) X.Platform.pool(this);
  };
  X.Board.prototype.reset = function () {
    this.boardBody && (this.boardBody.SetAngularVelocity(0), this.boardBody.SetAngle(0));
  };
  X.Board.prototype.switchToLevel = function (a) {
    this.reset();
    if (a.board !== this.currentBoard) {
      this.currentBoard = a.board;
      this.platforms.forEach(function (a) {
        a.remove();
      });
      this.platforms = [];
      this.boardBody && this.game.boxWorld.DestroyBody(this.boardBody);
      var b = new U.BodyDef();
      b.userData = "board";
      b.type = U.Body.b2_kinematicBody;
      b.position.Set(6, 4.5);
      this.boardBody = this.game.boxWorld.CreateBody(b);
      a = Z.BOARDS[a.board];
      b = 0;
      for (var n; n = a.sticks[b]; b++) n = X.Platform.pop.apply(X.Platform, [this].concat(n)), this.platforms.push(n);
    }
  };
  X.Board.prototype.update = function (a) {
    if (this.boardBody) {
      var b = Number(this.game.controls.tilt) || 0;
      this.game.controls.isRightDown && (b += 90);
      this.game.controls.isLeftDown && (b -= 90);
      b = Math.min(Z.MAX_ANGLE, Math.max(-Z.MAX_ANGLE, b));
      var n = this.boardBody.GetAngularVelocity() / Math.PI * 180,
        p = this.boardBody.GetAngle() / Math.PI * 180,
        h = n / Z.ANGULAR_ACCELERATION,
        g = Math.abs(b - p);
      n = .01 > g ? 0 : g > Math.abs(n * h) ? Math.min(X.Constants.MAX_ANGULAR_VELOCITY, Math.max(-X.Constants.MAX_ANGULAR_VELOCITY, n + (b > p ? 1 : -1) * Z.ANGULAR_ACCELERATION * a)) : n > X.Constants.ANGULAR_ACCELERATION * a ? n - X.Constants.ANGULAR_ACCELERATION * a : n < -Z.ANGULAR_ACCELERATION * a ? n + X.Constants.ANGULAR_ACCELERATION * a : b - p;
      this.boardBody.SetAngularVelocity(n / 180 * Math.PI);
    }
  };
  X.Board.prototype.render = function () {
    if (this.boardBody) {
      var a = .4 < Math.abs(this.boardBody.GetAngularVelocity());
      this.isRotating !== a && (this.isRotating = a, window.santaApp.fire("sound-trigger", a ? "gb_box_turn_start" : "gb_box_turn_stop"));
      a = this.boardBody.GetAngle();
      var b = -a * X.Constants.GEAR_SPEED,
        n = a * X.Constants.GEAR_SPEED * 1.7;
      this.elem.css("transform", "translateZ(0) rotate(" + a + "rad)");
      this.bigGearLeft.css("transform", "translateZ(0) rotate(" + (b - .104719755) + "rad)");
      this.smallGearLeft.css("transform", "translateZ(0) rotate(" + (n + .366519143) + "rad)");
      this.bigGearRight.css("transform", "translateZ(0) rotate(" + (b + .0872664626) + "rad)");
      this.smallGearRight.css("transform", "translateZ(0) rotate(" + (n + .34906585) + "rad)");
    }
  };
  X.Controls = function (a) {
    this.game = a;
    this.tutorial = a.tutorial;
    this.isDesktopish_ = !X.shared.utils.touchEnabled;
    this.lastSensorTilt_ = this.landscapeSign_ = 0;
    this.iosPermissionRequested_ = !1;
    this.onKeyDown_ = this.onKeyDown_.bind(this);
    this.onKeyUp_ = this.onKeyUp_.bind(this);
    this.onDeviceOrientation_ = this.onDeviceOrientation_.bind(this);
    this.onTouchStart_ = this.onTouchStart_.bind(this);
    this.onTouchEnd_ = this.onTouchEnd_.bind(this);
    this.ensureIosPermission_ = this.ensureIosPermission_.bind(this);
    $(window).on("keydown.gumball", this.onKeyDown_);
    $(window).on("keyup.gumball", this.onKeyUp_);
    $(window).on("deviceorientation.gumball", this.onDeviceOrientation_);
    $(window).on("touchstart.gumball", this.onTouchStart_);
    $(window).on("touchend.gumball touchcancel.gumball", this.onTouchEnd_);
    $(window).on("click.gumball touchend.gumball", this.ensureIosPermission_);
  };
  X.Controls.prototype.isRightDown = !1;
  X.Controls.prototype.isLeftDown = !1;
  X.Controls.prototype.tilt = 0;
  X.Controls.prototype.touchActive = !1;
  X.Controls.prototype.ensureIosPermission_ = function () {
    if (!this.iosPermissionRequested_) {
      var a = window.DeviceOrientationEvent;
      if (a && "function" === typeof a.requestPermission) {
        this.iosPermissionRequested_ = !0;
        var b = this;
        a.requestPermission().then(function (a) {
          "granted" === a ? ($(window).off("deviceorientation.gumball", b.onDeviceOrientation_), $(window).on("deviceorientation.gumball", b.onDeviceOrientation_)) : b.iosPermissionRequested_ = !1;
        })["catch"](function () {
          b.iosPermissionRequested_ = !1;
        });
      }
    }
  };
  X.Controls.prototype.getScreenAngle_ = function (a) {
    if ("number" === typeof a && !isNaN(a)) return (Math.round(a) % 360 + 360) % 360;
    a = 0;
    var b = window.screen && window.screen.orientation;
    b && "number" === typeof b.angle ? a = b.angle : "number" === typeof window.orientation ? a = window.orientation : window.innerWidth > window.innerHeight && (a = 90);
    return (Math.round(a) % 360 + 360) % 360;
  };
  X.Controls.prototype.computeTiltDegrees_ = function (a, b, n) {
    var p = Math.PI / 180;
    a *= p;
    b = Math.sin(b * p) * Math.cos(a);
    p = -Math.sin(a);
    a = window.innerWidth > window.innerHeight;
    n = this.getScreenAngle_(n);
    a || 90 === n || 270 === n ? (90 === n ? this.landscapeSign_ = 1 : 270 === n ? this.landscapeSign_ = -1 : -.3 > b ? this.landscapeSign_ = 1 : .3 < b ? this.landscapeSign_ = -1 : 0 === this.landscapeSign_ && (this.landscapeSign_ = 1), n = -p * this.landscapeSign_) : 180 === n ? n = -b : (this.landscapeSign_ = 0, n = b);
    n = Math.max(-1, Math.min(1, n));
    return 180 / Math.PI * Math.asin(n);
  };
  X.Controls.prototype.onDeviceOrientation_ = function (a) {
    a = a.originalEvent || a;
    if (null != a.gamma && null != a.beta) {
      var b = !1 === a.isTrusted || "undefined" !== typeof CustomEvent && a instanceof CustomEvent;
      if (!this.isDesktopish_ || b) {
        var n = Date.now();
        if (!b) this.lastNativeOrientMs_ = n;else if (this.lastNativeOrientMs_ && 250 > n - this.lastNativeOrientMs_) return;
        this.iosPermissionRequested_ = !0;
        a = this.computeTiltDegrees_(Number(a.beta), Number(a.gamma), a.screenAngle);
        this.lastSensorTilt_ = Number(a.toFixed(1));
        this.touchActive || (this.tilt = this.lastSensorTilt_, !this.tiltStarted && 2 < Math.abs(this.tilt) && (this.tutorial.off("device-tilt"), this.tiltStarted = !0));
      }
    }
  };
  X.Controls.prototype.onKeyDown_ = function (a) {
    37 === a.keyCode ? this.isLeftDown = !0 : 39 === a.keyCode && (this.isRightDown = !0);
    this.arrowPressed || 37 !== a.keyCode && 39 !== a.keyCode || (this.tutorial.off("keys-leftright"), this.tutorial.off("spacenav-leftright"), this.arrowPressed = !0);
  };
  X.Controls.prototype.onKeyUp_ = function (a) {
    37 === a.keyCode ? this.isLeftDown = !1 : 39 === a.keyCode && (this.isRightDown = !1);
  };
  X.Controls.prototype.setDirectionFromTouch = function (a) {
    this.isRightDown = this.isLeftDown = !1;
    a < window.innerWidth / 2 ? (this.tilt = -15, this.isLeftDown = !0) : (this.tilt = 15, this.isRightDown = !0);
  };
  X.Controls.prototype.onTouchStart_ = function (a) {
    a = a.originalEvent || a;
    a.touches && a.touches.length && (this.touchActive = !0, this.setDirectionFromTouch(a.touches[0].clientX), this.touchStarted || (this.tutorial.off("device-tilt"), this.touchStarted = !0));
  };
  X.Controls.prototype.onTouchEnd_ = function (a) {
    var b = a.originalEvent || a;
    "touchcancel" !== a.type && b.touches && 0 < b.touches.length ? (this.setDirectionFromTouch(b.touches[0].clientX), this.touchActive = !0) : (this.tilt = this.lastSensorTilt_ || 0, this.isRightDown = this.isLeftDown = this.touchActive = !1);
  };
  X.Spawner = function (a, b) {
    this.game = a;
    this.elem = b;
    this.performSpawn_ = this.performSpawn_.bind(this);
    this.goToNextSpawn_ = this.goToNextSpawn_.bind(this);
    this.queue = [];
    this.isPullingLever_ = this.isSpawning_ = !1;
    this.spawnGen_ = this.animFallbackTimer_ = this.spawnTimer_ = 0;
    this.elfHeadWrap_ = (this.elfElem_ = b.find(".ceiling-pipe-elf")[0] || null) ? this.elfElem_.querySelector(".elf-head-wrap") : null;
    this.elfEyeTracks_ = this.elfElem_ ? Array.prototype.slice.call(this.elfElem_.querySelectorAll(".elf-eye-track")) : [];
    this.elfLastTime_ = 0;
    this.elfBlinkTimer_ = 1.6;
    this.elfBlinkPhase_ = 0;
    this.elfDoubleBlink_ = !1;
    this.elfMode_ = "observe";
    this.elfModeTimer_ = 2.8;
    this.elfIdlePhase_ = this.elfHappyTimer_ = 0;
    this.elfLastPoseKey_ = "";
    this.elfCurEyeY_ = this.elfCurEyeX_ = this.elfCurRot_ = 0;
    this.reset();
  };
  X.Spawner.prototype.reset = function () {
    this.spawnGen_++;
    this.x = 600;
    this.queue = [];
    this.isPullingLever_ = this.isSpawning_ = !1;
    this.spawnTimer_ && (window.clearTimeout(this.spawnTimer_), this.spawnTimer_ = 0);
    this.animFallbackTimer_ && (window.clearTimeout(this.animFallbackTimer_), this.animFallbackTimer_ = 0);
    this.elem.off("animationend.spawner");
    this.elem.removeClass("toggle-lever");
    this.elfLastTime_ = 0;
    this.elfBlinkTimer_ = 1.5;
    this.elfBlinkPhase_ = 0;
    this.elfMode_ = "observe";
    this.elfModeTimer_ = 3;
    this.elfHappyTimer_ = 0;
    this.render();
  };
  X.Spawner.prototype.onScore = function () {
    this.elfHappyTimer_ = .85;
  };
  X.Spawner.prototype.spawnSphere = function (a) {
    this.queue.push(a);
    this.isSpawning_ || this.goToNextSpawn_();
  };
  X.Spawner.prototype.goToNextSpawn_ = function () {
    var a = this.queue[0];
    if (a) {
      this.isSpawning_ = !0;
      var b = Math.abs(a.initialX - this.x);
      if (1 > b) this.performSpawn_();else {
        var n = this.x;
        Y.step(b / X.Constants.SPAWNER_VELOCITY, function (b) {
          this.x = n + (a.initialX - n) * b;
        }.bind(this), this.performSpawn_);
      }
    } else this.isSpawning_ = !1;
  };
  X.Spawner.prototype.performSpawn_ = function () {
    var a = this.queue.shift();
    if (a) {
      a.spawn();
      window.santaApp.fire("sound-trigger", "gb_new_ball");
      this.elem.off("animationend.spawner");
      this.elem.removeClass("toggle-lever");
      var b = this,
        n = this.spawnGen_;
      this.spawnTimer_ = window.setTimeout(function () {
        b.spawnTimer_ = 0;
        if (b.spawnGen_ === n) {
          var a = !1,
            h = function (g) {
              g && g.target && !$(g.target).hasClass("ceiling-pipe-hand") && !$(g.target).hasClass("ceiling-pipe-lever") || a || b.spawnGen_ !== n || (a = !0, b.isPullingLever_ = !1, b.animFallbackTimer_ && (window.clearTimeout(b.animFallbackTimer_), b.animFallbackTimer_ = 0), b.elem.off("animationend.spawner"), b.elem.removeClass("toggle-lever"), b.elfMode_ = "observe", b.elfModeTimer_ = 3.2 + 2 * Math.random(), b.goToNextSpawn_());
            };
          b.isPullingLever_ = !0;
          b.elem.on("animationend.spawner", h);
          b.animFallbackTimer_ = window.setTimeout(h, 800);
          b.elem.addClass("toggle-lever");
        }
      }, 100);
    } else this.isSpawning_ = !1, console.debug("performSpawn_ without queue");
  };
  X.Spawner.prototype.getObservedBallPos_ = function () {
    if (!this.game || !this.game.spheres || !this.game.spheres.length) return null;
    for (var a = null, b = Infinity, n = this.x - 55, p = 0; p < this.game.spheres.length; p++) {
      var h = this.game.spheres[p];
      if (h && !h.dead && h.ballBody && h.ballBody.IsActive()) {
        var g = h.ballBody.GetPosition();
        if (g) {
          h = g.x / X.Constants.PHYSICS_SCALE;
          g = g.y / X.Constants.PHYSICS_SCALE;
          var u = Math.hypot(h - n, .6 * (g - 220));
          u < b && (b = u, a = {
            x: h,
            y: g
          });
        }
      }
    }
    return a;
  };
  X.Spawner.prototype.updateElf_ = function () {
    if (this.elfElem_ && this.elfHeadWrap_) {
      var a = window.performance && performance.now ? performance.now() / 1E3 : +new Date() / 1E3,
        b = this.elfLastTime_ ? Math.min(.1, Math.max(0, a - this.elfLastTime_)) : .016;
      this.elfLastTime_ = a;
      this.elfIdlePhase_ += b;
      this.elfBlinkTimer_ -= b;
      0 >= this.elfBlinkTimer_ && (0 === this.elfBlinkPhase_ ? (this.elfElem_.classList.add("is-blinking"), this.elfBlinkPhase_ = 1, this.elfBlinkTimer_ = .135, this.elfDoubleBlink_ = .28 > Math.random()) : 1 === this.elfBlinkPhase_ ? (this.elfElem_.classList.remove("is-blinking"), this.elfDoubleBlink_ ? (this.elfBlinkPhase_ = 2, this.elfBlinkTimer_ = .11) : (this.elfBlinkPhase_ = 0, this.elfBlinkTimer_ = 2 + 2.8 * Math.random())) : 2 === this.elfBlinkPhase_ ? (this.elfElem_.classList.add("is-blinking"), this.elfBlinkPhase_ = 3, this.elfBlinkTimer_ = .12) : (this.elfElem_.classList.remove("is-blinking"), this.elfBlinkPhase_ = 0, this.elfBlinkTimer_ = 2.2 + 3 * Math.random()));
      0 < this.elfHappyTimer_ && (this.elfHappyTimer_ = Math.max(0, this.elfHappyTimer_ - b));
      this.elfModeTimer_ -= b;
      0 >= this.elfModeTimer_ && (a = Math.random(), .48 > a ? (this.elfMode_ = "observe", this.elfModeTimer_ = 3.2 + 2.4 * Math.random()) : .76 > a ? (this.elfMode_ = "front", this.elfModeTimer_ = 2.2 + 1.6 * Math.random()) : .9 > a ? (this.elfMode_ = "left", this.elfModeTimer_ = 1.5 + 1.2 * Math.random()) : (this.elfMode_ = "lever", this.elfModeTimer_ = 1.6 + 1.2 * Math.random()));
      var n = a = !1,
        p = .65 * Math.sin(2.2 * this.elfIdlePhase_),
        h = 0,
        g = 0;
      var u = this.getObservedBallPos_();
      var m = this.x - 55;
      this.isPullingLever_ ? (n = a = !1, u = 7, h = .6, g = .4) : 0 < this.elfHappyTimer_ ? (a = !0, u = 8 * Math.sin(16 * this.elfHappyTimer_), p = 2 * -Math.abs(Math.sin(12 * this.elfHappyTimer_)), g = -.3) : "front" === this.elfMode_ ? (a = !0, u ? (h = u.x - m, u = Math.max(-9, Math.min(9, h / 38)), h = Math.max(-1.2, Math.min(1.2, h / 150)), g = .9) : (u = 5 * Math.sin(1.6 * this.elfIdlePhase_), h = .9 * Math.sin(1.1 * this.elfIdlePhase_), g = .3)) : "left" === this.elfMode_ ? (n = !0, u = -10 + 3 * Math.sin(2 * this.elfIdlePhase_), h = .5, g = .4) : "lever" === this.elfMode_ ? (u = 3 + 2 * Math.sin(1.8 * this.elfIdlePhase_), h = .4) : u ? (h = u.x - m, u = Math.max(40, u.y - 120), -130 > h ? (n = !0, u = -Math.max(12, Math.min(24, 12 + u / 35)), h = .5, g = .8) : 85 >= h ? (a = !0, u = Math.max(-8, Math.min(8, h / 25)), h = Math.max(-1.1, Math.min(1.1, h / 100)), g = 1.25) : (u = Math.max(14, Math.min(25, 13 + u / 35)), h = .5, g = .9)) : (u = 15 + 3 * Math.sin(1.5 * this.elfIdlePhase_), h = .3, g = .7);
      b = 1 - Math.exp(-10 * b);
      this.elfCurRot_ += (u - this.elfCurRot_) * b;
      this.elfCurEyeX_ += (h - this.elfCurEyeX_) * b;
      this.elfCurEyeY_ += (g - this.elfCurEyeY_) * b;
      b = a ? "F" : n ? "L" : "R";
      b !== this.elfLastPoseKey_ && (this.elfLastPoseKey_ = b, this.elfElem_.classList.toggle("is-front", a), this.elfElem_.classList.toggle("is-left", n));
      this.elfHeadWrap_.style.transform = "translateY(" + p.toFixed(2) + "px) rotate(" + this.elfCurRot_.toFixed(1) + "deg)";
      b = "translate(" + this.elfCurEyeX_.toFixed(2) + "px, " + this.elfCurEyeY_.toFixed(2) + "px)";
      for (a = 0; a < this.elfEyeTracks_.length; a++) this.elfEyeTracks_[a].style.transform = b;
    }
  };
  X.Spawner.prototype.render = function () {
    this.elem.css("transform", "translate3d(" + this.x + "px, 0, 0)");
    this.updateElf_();
  };
  X.Sphere = function (a) {
    X.Sphere.counter = X.Sphere.counter % 6 + 1;
    this.game = a;
    this.elem = $('<div class="sphere hidden" />').addClass("sphere--" + X.Sphere.counter);
    this.ballBody = null;
    this.dead = this.collided = !1;
    this.initialX = null;
    this.soundFrameCounter = 0;
    this.elem.appendTo(this.game.spheresElem);
  };
  X.Sphere.counter = 0;
  X.shared.pools.mixin(X.Sphere);
  X.Sphere.prototype.onInit = function (a) {
    this.dead = !1;
    this.initialX = a;
    this.respawns = 0;
    a = new U.BodyDef();
    a.type = U.Body.b2_dynamicBody;
    a.userData = this;
    a.active = !1;
    this.ballBody = this.game.boxWorld.CreateBody(a);
    a = new U.FixtureDef();
    a.userData = "sphere";
    a.shape = new U.CircleShape(Z.SPHERE_RADIUS * Z.PHYSICS_SCALE);
    a.density = 1;
    a.restitution = .2;
    this.ballBody.CreateFixture(a);
  };
  X.Sphere.prototype.onDispose = function () {
    this.game.boxWorld.DestroyBody(this.ballBody);
    this.ballBody.SetUserData(null);
    this.dead = !0;
    this.elem.css("transform", "");
    this.elem.addClass("hidden");
  };
  X.Sphere.prototype.spawn = function () {
    this.elem.removeClass("hidden");
    this.respawnTimer = !1;
    this.ballBody.SetPositionAndAngle(new U.Vec2((this.initialX + Math.random()) * Z.PHYSICS_SCALE, 0), 0);
    this.ballBody.SetLinearVelocity(new U.Vec2(0, 0));
    this.ballBody.SetAngularVelocity(0);
    this.ballBody.SetActive(!0);
  };
  X.Sphere.prototype.update = function (a) {
    this.collided && this.processCollision_();
    !1 !== this.respawnTimer && (this.respawnTimer -= a, 0 > this.respawnTimer && this.ballBody.IsActive() && this.shouldRespawn_());
  };
  X.Sphere.prototype.render = function () {
    var a = this.ballBody.GetPosition(),
      b = this.ballBody.GetAngle();
    this.elem.css("transform", "translate3d(" + a.x / Z.PHYSICS_SCALE + "px, " + a.y / Z.PHYSICS_SCALE + "px, 0) rotate(" + b.toFixed(6) + "rad)");
    0 === this.soundFrameCounter && this.updateSound_();
    this.soundFrameCounter = (this.soundFrameCounter + 1) % 3;
  };
  X.Sphere.prototype.updateSound_ = function () {
    for (var a = this.ballBody.GetContactList(), b = !1; a && !b;) b = a.other.GetUserData(), b = a.contact.IsTouching() && ("board" === b || "floor" === b), a = a.next;
    a = Math.min(1, Math.abs(this.ballBody.GetLinearVelocity().x) / 2);
    !1 === b && (a = 0);
    window.santaApp.fire("sound-trigger", {
      name: "gb_ball_rolling",
      args: [a]
    });
  };
  X.Sphere.prototype.processCollision_ = function () {
    if ("oob" === this.collided) this.shouldRespawn_();else if ("funnel" === this.collided) {
      window.santaApp.fire("sound-trigger", "gb_ball_into_machine");
      var a = this.ballBody.GetPosition();
      this.game.hitTarget(this, 100 * a.x, 100 * a.y);
      X.Sphere.push(this);
    }
    this.collided = !1;
  };
  X.Sphere.prototype.shouldRespawn_ = function () {
    window.santaApp.fire("sound-trigger", "gb_ballfallout");
    this.respawns++;
    this.ballBody.SetActive(!1);
    this.game.spawner.spawnSphere(this);
  };
  X.Sphere.prototype.onContact = function (a) {
    if ("oob" === a || "funnel" === a) this.collided = a;
    "target" === a && window.santaApp.fire("sound-trigger", "gb_ball_bounce");
    "floor" === a && (this.respawnTimer = Z.SPHERE_RESPAWN_TIMER);
  };
  X.Game = function (a) {
    this.elem = $(a);
    this.boardElem = this.elem.find(".gameboard");
    this.spheresElem = this.elem.find(".spheres");
    this.bgElem = this.elem.find(".bg");
    this.viewElem = this.elem.find(".scene");
    this.spawner = new X.Spawner(this, this.elem.find(".ceiling-pipe"));
    this.ballsRemaining = this.elem.find(".js-balls-remaining");
    this.ballsAvailable = this.elem.find(".js-balls-available");
    this.scoreboard = new X.shared.Scoreboard(this, this.elem.find(".board"), X.Constants.LEVELS.length);
    this.gameoverView = new X.shared.Gameover(this, this.elem.find(".gameover"));
    this.levelUp = new X.shared.LevelUp(this, this.elem.find(".levelup"), this.elem.find(".levelup--number"));
    this.tutorial = new X.shared.Tutorial("device-tilt keys-leftright spacenav-leftright");
    this.controls = new X.Controls(this);
    this.spheres = [];
    this.hidden = this.paused = this.isPlaying = !1;
    this.scale = 1;
    this.debug = !!location.search.match(/[?&]debug=true/);
    this.gameStartTime = +new Date();
    this.createBoxWorld_();
    this.board = new X.Board(this, this.boardElem);
    this.onFrame_ = this.onFrame_.bind(this);
    this.bumpLevel_ = this.bumpLevel_.bind(this);
    this.watchSceneSize_();
    this.preloadSpheres_();
  };
  X.Game.prototype.preloadSpheres_ = function () {
    for (var a = 0; 10 > a; a++) X.Sphere.pool(this);
  };
  X.Game.prototype.createBoxWorld_ = function () {
    this.boxWorld = new U.World(new U.Vec2(0, 20), !1);
    if (this.debug) {
      var a = $("<canvas>").css({
          position: "absolute",
          zIndex: 100,
          left: "50%",
          top: "50%",
          margin: "-450px 0 0 -600px"
        }).attr({
          width: 1200,
          height: 900
        }).appendTo(this.viewElem),
        b = new U.DebugDraw();
      b.SetSprite(a[0].getContext("2d"));
      b.SetDrawScale(100);
      b.SetFillAlpha(.5);
      b.SetFlags(U.DebugDraw.e_shapeBit);
      this.boxWorld.SetDebugDraw(b);
    }
    a = new U.BodyDef();
    a.type = U.Body.b2_staticBody;
    a.userData = "floor";
    a.position.Set(6, 4.5);
    this.staticBody = this.boxWorld.CreateBody(a);
    a = new U.FixtureDef();
    a.shape = new U.PolygonShape();
    a.userData = "floor";
    a.shape.SetAsOrientedBox(4, .08, new U.Vec2(-5.21, 3.04));
    this.staticBody.CreateFixture(a);
    a.shape.SetAsOrientedBox(4, .08, new U.Vec2(5.21, 3.04));
    this.staticBody.CreateFixture(a);
    a.userData = null;
    a.shape.SetAsArray([new U.Vec2(-1.21, 3.12), new U.Vec2(-1.21, 2.61), new U.Vec2(-.94, 3.12)]);
    this.staticBody.CreateFixture(a);
    a.shape.SetAsArray([new U.Vec2(1.21, 3.12), new U.Vec2(.94, 3.12), new U.Vec2(1.21, 2.61)]);
    this.staticBody.CreateFixture(a);
    a.userData = "funnel";
    a.shape.SetAsOrientedBox(2.3, .08, new U.Vec2(0, 3.38));
    this.staticBody.CreateFixture(a);
    a.userData = "oob";
    a.shape.SetAsOrientedBox(.08, 4, new U.Vec2(-6.6, 0));
    this.staticBody.CreateFixture(a);
    a.shape.SetAsOrientedBox(.08, 4, new U.Vec2(6.6, 0));
    this.staticBody.CreateFixture(a);
    this.boxWorld.SetContactListener({
      BeginContact: function (a) {
        if (a = this.getInterestingData(a)) a[0].onContact(a[1].GetUserData());
      },
      EndContact: function () {},
      PreSolve: function () {},
      PostSolve: function (a, b) {
        .3 > b.normalImpulses[0] || (a = (a = this.getInterestingData(a)) && a[1].GetUserData(), "floor" !== a && "cone" !== a || window.santaApp.fire("sound-trigger", {
          name: "gb_ball_bounce",
          args: [b.normalImpulses[0]]
        }));
      },
      getInterestingData: function (a) {
        var b = a.GetFixtureA().GetBody().GetUserData();
        if (b && b instanceof X.Sphere) return [b, a.GetFixtureB()];
        if ((b = a.GetFixtureB().GetBody().GetUserData()) && b instanceof X.Sphere) return [b, a.GetFixtureA()];
      }
    });
  };
  X.Game.prototype.onFrame_ = function () {
    if (this.isPlaying) {
      var a = +new Date() / 1E3,
        b = Math.min(1, a - this.lastFrame);
      this.lastFrame = a;
      this.update(b);
      this.spawner.render();
      this.board.render();
      this.spheres.forEach(function (a) {
        a.render();
      });
      this.scoreboard.onFrame(b);
      this.debug && this.boxWorld.DrawDebugData();
      this.requestId = window.requestAnimationFrame(this.onFrame_);
    }
  };
  X.Game.prototype.update = function (a) {
    for (; 1E-4 < a;) {
      var b = Math.min(a, X.Constants.MIN_PHYSICS_FPS);
      Y.onFrame(b);
      this.board.update(b);
      this.boxWorld.Step(b, 10);
      for (var n = 0, p; p = this.spheres[n]; n++) p.update(b), p.dead && this.spheres.splice(n--, 1);
      a -= b;
    }
  };
  X.Game.prototype.bumpLevel_ = function () {
    this.level++;
    var a = Math.floor(this.level / X.Constants.LEVELS.length),
      b = X.Constants.LEVELS[this.level % X.Constants.LEVELS.length];
    0 < this.level && window.santaApp.fire("sound-trigger", "gb_level_up");
    var n = X.Constants.TIME_PER_LEVEL;
    n -= Math.min(20, a * X.Constants.LESS_TIME_PER_CYCLE);
    this.scoreboard.setLevel(this.level);
    this.scoreboard.addTime(n);
    this.board.switchToLevel(b);
    this.remainingBalls = this.availableBalls = b.balls.length;
    this.ballsAvailable.css("transform", "translateZ(0) scaleX(0)");
    this.ballsRemaining.css("transform", "translateZ(0) scaleX(" + this.remainingBalls / 10 + ")");
    Y.after(1, function () {
      b.balls.forEach(function (a) {
        a = X.Sphere.pop(this, 600 + a.x);
        this.spawner.spawnSphere(a);
        this.spheres.push(a);
      }, this);
    }.bind(this));
  };
  X.Game.prototype.hitTarget = function (a) {
    this.remainingBalls--;
    this.ballsAvailable.css("transform", "translateZ(0) scaleX(" + (this.availableBalls - this.remainingBalls) / 10 + ")");
    this.scoreboard.addScore(50 * Math.max(1, this.level + 1 - a.respawns));
    if (this.spawner && this.spawner.onScore) this.spawner.onScore();
    0 === this.remainingBalls && (this.level === Z.LEVELS.length - 1 ? this.gameover() : this.levelUp.show(this.level + 2, this.bumpLevel_));
  };
  X.Game.prototype.start = function () {
    this.restart();
    this.tutorial.start();
    window.santaApp.fire("sound-trigger", "gb_game_start");
  };
  X.Game.prototype.restart = function () {
    this.spheres.forEach(function (a) {
      a.remove();
    });
    this.spheres = [];
    this.level = (+(location.search.match(/[?&]level=(\d+)/) || [])[1] || 1) - 2;
    this.paused = !1;
    Y.reset();
    this.spawner.reset();
    this.board.reset();
    this.scoreboard.reset();
    this.bumpLevel_();
    window.santaApp.fire("sound-ambient", "music_start_ingame");
    window.santaApp.fire("sound-trigger", "gb_game_start");
    window.santaApp.fire("analytics-track-game-start", {
      gameid: "gumball"
    });
    this.unfreezeGame();
  };
  X.Game.prototype.freezeGame = function () {
    this.isPlaying = !1;
    this.elem.addClass("frozen");
  };
  X.Game.prototype.unfreezeGame = function () {
    this.isPlaying || (this.elem.removeClass("frozen").focus(), this.isPlaying = !0, this.lastFrame = +new Date() / 1E3, this.requestId = window.requestAnimationFrame(this.onFrame_));
  };
  X.Game.prototype.gameover = function () {
    this.freezeGame();
    this.gameoverView.show();
    window.santaApp.fire("sound-trigger", "gb_game_over");
    window.santaApp.fire("sound-trigger", "music_ingame_gameover");
    window.santaApp.fire("analytics-track-game-over", {
      gameid: "gumball",
      score: this.scoreboard.score,
      level: this.level,
      timePlayed: new Date() - this.gameStartTime
    });
  };
  X.Game.prototype.pause = function () {
    this.paused = !0;
    this.freezeGame();
  };
  X.Game.prototype.resume = function () {
    this.paused = !1;
    this.unfreezeGame();
  };
  X.Game.prototype.setScale = function (a, b, n) {
    this.scale = a;
    this.viewElem.css({
      transform: "scale(" + a + ")",
      width: b / a + "px",
      height: n / a + "px"
    });
  };
  X.Game.prototype.watchSceneSize_ = function () {
    function a() {
      var a = window.innerWidth,
        p = window.innerHeight - window.santaApp.headerSize,
        h = 900 > a ? a / 900 : 1;
      h = 800 > p ? Math.min(p / 800, h) : h;
      b.setScale(h, a, p);
    }
    var b = this;
    a();
    $(window).on("resize.gumball", a);
  };
  X.Game.prototype.dispose = function () {
    this.isPlaying && window.santaApp.fire("analytics-track-game-quit", {
      gameid: "gumball",
      timePlayed: new Date() - this.gameStartTime,
      level: this.level
    });
    this.freezeGame();
    window.cancelAnimationFrame(this.requestId);
    $(window).off(".gumball");
    $(document).off(".gumball");
    this.levelUp.dispose();
    this.tutorial.dispose();
    X.shared.pools.empty();
  };
  _globalExport = X.Game;
}).call(self);
var Game = _globalExport;
sceneApi.preload.sounds('gb_load_sounds', 40);
sceneApi.preload.images('img/board.svg', 'img/bowl.svg', 'img/cane-shadow.svg', 'img/cane.svg', 'img/logo.svg', 'img/panel.svg', 'img/sphere.svg', 'img/toppipe-hand.svg', 'img/toppipe.svg', 'img/wheelbig.svg', 'img/wheelsmall.svg', 'img/windows.png');
sceneApi.config({
  sound: [],
  orientation: 'landscape',
  pause: true,
  tilt: true
});
const game = new Game(document.getElementById('module-gumball'));
sceneApi.addEventListener('pause', ev => game.pause());
sceneApi.addEventListener('resume', ev => game.resume());
sceneApi.addEventListener('restart', ev => game.restart());
sceneApi.ready(async () => {
  game.start();
});
